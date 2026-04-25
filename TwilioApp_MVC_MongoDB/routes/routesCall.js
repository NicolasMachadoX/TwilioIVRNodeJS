const {Router} = require('express')
const twilio = require("twilio");
// Descargar la biblioteca de ayuda desde https://www.twilio.com/docs/node/install

const app = require('express')
const holdMusic = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
const differentNumberAt3am = "+1 456 567 5567";
const phone_tree = require('../database/menus.js')
const twilioPhone = "+12343545565"
const userPhone = "+5731345454";  // Número al que llamarás
// Obtener las credenciales de Twilio desde las variables de entorno
const accountSid = '000000000000000000000000000000000';
const authToken = '0000000000000000000000000000000000';
const client = twilio(accountSid, authToken);

const { createCall, normalCall } = require('../controllers/controllersCalls.js');


const router = Router();

router.post('/make-call', createCall)

router.get("/call", async (req, res) => {
    try {
      const call = await client.calls.create({
        url: "https://2936-191-110-69-18.ngrok-free.app/voice", // Aquí la URL pública que exponga /voice
        to: userPhone,
        from: twilioPhone,
      });
  
      res.send(`Llamada iniciada. SID: ${call.sid}`);
    } catch (err) {
      console.error(err);
      res.status(500).send("Error al iniciar la llamada.");
    }
  });
  


// Ruta principal IVR
router.post("/voice", (req, res) => {
    const twiml = new twilio.twiml.VoiceResponse();
  
    twiml.say("Hola. Presione un número del uno al nueve para escuchar un mensaje.", {
      voice: "alice",
      language: "es-ES",
    });
  
    const gather = twiml.gather({
      numDigits: 1,
      action: "/gather",
      method: "POST",
    });
  
    gather.say("Por favor, presione un número ahora.", {
      voice: "alice",
      language: "es-ES",
    });
  
    res.type("text/xml");
    res.send(twiml.toString());
  });
  
  // Ruta para manejar la opción elegida
  router.post("/gather", (req, res) => {
    const digit = req.body.Digits;
    const twiml = new twilio.twiml.VoiceResponse();
  
    if (digit >= "1" && digit <= "9") {
      twiml.say(`Usted ha presionado el número ${digit}.`, {
        voice: "alice",
        language: "es-ES",
      });
      twiml.redirect("/voice"); // Volver al menú
    } else {
      twiml.say("Opción no válida. Intentémoslo de nuevo.", {
        voice: "alice",
        language: "es-ES",
      });
      twiml.redirect("/voice");
    }
  
    res.type("text/xml");
    res.send(twiml.toString());
  });



router.post("/handle-input", (req, res) => {
    const digits = req.body.Digits;

    if (!digits) {
        res.send(playInvalidInput()); // Llama a la función si no hay input
    } else {
        // Manejar el input válido
    }
});


// POST route to initiate a call and play the menu options to the caller.
router.post('/call3', (req, res) => {
    const currentHour = getPacificTime();

    if (currentHour >= 3 && currentHour < 4) {

        callAt3am(req,res);

    }else{

           
        normalCall(req,res);
        
            };
});


// Actions for submenu options, defined by unique identifiers.




// Handles the key pressed by the user, navigates the menu tree, and triggers actions.
let attemptCount = 0;  // Variable to track the number of failed attempts

// Handle the key press by the user
router.post('/handle-key', (req, res) => {

        digitsNormal(req,res);
 
});


// if is an emergency
router.post('/handle-emergency', (req, res) => {
    const digit = req.body.Digits;

    if (digit === '9') {
        console.log('Emergency detected. Calling...');
        digitsNormal(req,res); // Call the emergency function
    } else {
        console.log('No emergency input detected.');
    }

    // Respond to Twilio
    const twiml = new twilio.twiml.VoiceResponse();
    twiml.say("Thank you. Goodbye.", { voice: "alice" });

    res.type('text/xml');
    res.send(twiml.toString());
});



//Invalid General Function



// Handle timeout and redirect to voicemail if the caller does not respond in time
router.post('/handle-timeout', (req, res) => {
    const twiml = new twilio.twiml.VoiceResponse();
    twiml.redirect('/voicemail');  // Redirect to voicemail
    res.type('text/xml');
    res.send(twiml.toString());  // Send the Twilio response to redirect the call
});

// Voicemail routing if no one answers the call
router.post('/voicemail', (req, res) => {
    const twiml = new twilio.twiml.VoiceResponse();
    twiml.say("We are sorry, no one is available to take your call right now. Please leave your message after the beep.");
    twiml.record({ maxLength: 30, action: '/handle-recording', method: 'POST' });  // Record the voicemail
    res.type('text/xml');
    res.send(twiml.toString());  // Send the Twilio response to record the message
});

// Handle the recorded voicemail after the caller leaves a message
router.post('/handle-recording', (req, res) => {
    const recordingUrl = req.body.RecordingUrl;  // Get the recording URL from the request
    console.log(`Recording URL: ${recordingUrl}`);  // Log the recording URL for reference
    const twiml = new twilio.twiml.VoiceResponse();
    twiml.say("Thank you for your message. Goodbye.");  // Thank the caller and end the call
    res.type('text/xml');
    res.send(twiml.toString());  // End the call
});



module.exports = router;