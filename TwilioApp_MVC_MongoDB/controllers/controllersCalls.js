// Descargar la biblioteca de ayuda desde https://www.twilio.com/docs/node/install
const twilio = require('twilio')
const app = require('express')
const holdMusic = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
const differentNumberAt3am = "+1 345 567 4556";
const phone_tree = require('../database/menus.js')
const twilioPhone = "+12343545565"
// Obtener las credenciales de Twilio desde las variables de entorno
const accountSid = '000000000000000000000000000000000';
const authToken = '000000000000000000000000000000000';
const client = twilio(accountSid, authToken);

const nombreArchivo = "MainMenuGreeting.m4a"

const axios = require("axios");

async function obtenerAudio() {
  try {
    // Hacer la petición GET al servidor
    const response = await axios.get(`http://localhost:6000/file/${nombreArchivo}`, {
      responseType: "arraybuffer", // Recibir datos binarios
    });

    // Convertir los datos en un Buffer
    const audioBuffer = Buffer.from(response.data);
    
    console.log("✅ Archivo recibido correctamente");

    return audioBuffer; // Retorna el Buffer con el audio
  } catch (error) {
    console.error("❌ Error al obtener el archivo:", error.message);
    return null;
  }
}

// 🔹 Llamar a la función y almacenar el audio en una constante
(async () => {
  const audio = await obtenerAudio("MainMenuGreeting.m4a");
  
  if (audio) {
    console.log("🎵 Audio almacenado en la variable:", audio);
  }
})();




async function createCall() {
    const call = await client.calls.create({
      from: "+12343545565", // Tu número de Twilio
      to: "+5731344554",  // Número al que llamarás
      url: "https://0002-191-110-69-18.ngrok-free.app/voice", // TwiML con la instrucción Play
    });
  
    console.log(call.sid);
  }
  
function getPacificTime(){
    const options = { timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    const pacificTime = new Date().toLocaleString('en-US', options);
    const [hours, minutes] = pacificTime.split(':').map(num => parseInt(num, 10));
    return hours;
};

async function generateTwilioMessage(req,res) {
    const twiml = new twilio.twiml.VoiceResponse();
    
    twiml.play('../database/audio/Main Menu/Main Menu Greeting.m4a'); // URL del audio


    res.type('text/xml');
    res.send(twiml.toString());

}


const normalCall = (req,res)=> {

    const mainMenu = phone_tree.label;  // Get the label for the main menu from the phone tree
    const menuOptions = phone_tree.submenu.map(item => item.label).join(' '); // Join submenu options
    const twimlMessage = generateTwilioMessage(); // Generate the twiml message

    client.calls
        .create({
            twiml: twimlMessage,  // Call initiated with the generated twiml
            from: twilioPhone,     // Caller's phone number (Twilio phone)
            to: '+5731344554',   // The phone number to call (provided in the request)
            timeout: 30,          // Set a timeout of 30 seconds for the call
        })
        .then(call => {
            res.send('Call initiated successfully');  // If call is initiated successfully, send a response
            console.log(call.sid);  // Log the Twilio SID for the call
        })
        .catch(error => {
            console.error(error);  // If there's an error initiating the call, log it
            res.status(500).send('Failed to initiate call');  // Send failure response
        });



};

function playInvalidInput() {
    return `<Response>
        <Play>VM recordings/invalid.m4a</Play>
    </Response>`;
}

const menuX = 

// Generates the Twilio message (twiml) for the initial call menu.






// Voicemail function to record the caller's message when no one is available to answer.
function voicemailBox() {
    return `<Response>
     
        <Play>unanswered2.m4a</Play>
        <Record maxLength="30" action="/handle-recording" method="POST" />
    </Response>`;
}



const callAt3am = (req, res) => {
    // Generar el mensaje TwiML con los audios After Hours y Emergency
    const twimlMessage = `
        <Response>
            <Play>VM recordings/after_hours.m4a</Play>
          
            <Gather numDigits="1" action="/handle-emergency" method="POST">
                 <Play>VM recordings/emergency.m4a</Play>
            </Gather>
          <Play>VM recordings/invalid.m4a</Play>
        </Response>
    `;

    // Iniciar la llamada con Twilio
    client.calls
        .create({
            twiml: twimlMessage, // TwiML con los audios
            from: twiliPhone,    // Número de Twilio
            to: differentNumberAt3am, // Número a llamar
            timeout: 30,         // Tiempo de espera antes de colgar
        })
        .then(call => {
            res.send('Call initiated successfully');
            console.log(call.sid);
        })
        .catch(error => {
            console.error(error);
            res.status(500).send('Failed to initiate call');
        });
};

const digitsNormal = (req,res)=> {


    const digit = req.body.Digits;  // Get the digit entered by the user
    const currentPath = req.query.CurrentPath || '';  // Get the current path in the menu
    const mainMenu = phone_tree.label;  // Main menu label
    const menuOptions = phone_tree.submenu.map(item => item.label).join(' '); // Join submenu options into a string

    // If no input is received (no digit pressed), increment the attempt count
    if (!digit) {
        attemptCount++;
        
        // If the attempt count is less than 3, repeat the menu
        if (attemptCount < 3) {
            const twiml = new twilio.twiml.VoiceResponse();
            
            // Generate the message for the menu and repeat it
            const twimlMessage = generateTwilioMessage(`${mainMenu} ${menuOptions}`);
            twiml.say("We did not receive any input. Please try again.", { voice: 'alice' });
            twiml.gather({ numDigits: 1, action: `/handle-key?CurrentPath=${currentPath}`, method: 'POST' });
            res.type('text/xml');
            return res.send(twiml.toString());  // Repeat the menu
        } else {
            // If after 3 attempts no input is received, end the call
            const twiml = new twilio.twiml.VoiceResponse();
            twiml.play(invalid.m4a)
            res.type('text/xml');
            return res.send(twiml.toString());  // End the call
        }
    }

    // Logic for handling when a valid digit is pressed
    // Continue navigating through the menu tree
    let currentMenu = phone_tree;  // Start with the main menu

    if (currentPath) {
        const pathKeys = currentPath.split('.');  // Split the path (e.g., "1.3")
        for (const key of pathKeys) {
            currentMenu = currentMenu.submenu[key];  // Navigate deeper into the tree
        }
    }

    // Find the selected option based on the digit pressed
    const selectedOption = currentMenu.submenu?.find(option => option.key === digit);

    if (selectedOption) {
        const newPath = currentPath ? `${currentPath}.${digit}` : digit;  // Update the path with the new digit

        const actionKey = newPath;  // Use the path as the key to find the action
        if (submenuActions[actionKey]) {
            submenuActions[actionKey]();  // Call the corresponding function for this option
        }

        // If the selected option has a submenu, present the submenu options
        if (selectedOption.submenu?.length > 0) {
            const submenuOptions = selectedOption.submenu.map(sub => sub.label).join(' ');

            const twiml = new twilio.twiml.VoiceResponse();
            twiml.say(selectedOption.label, { voice: 'alice' });  // Announce the label of the selected option
            twiml.gather({ numDigits: 1, action: `/handle-key?CurrentPath=${newPath}`, method: 'POST' });

            res.type('text/xml');
            res.send(twiml.toString());  // Send the Twilio response to present the submenu
        } else {
            // If there is no submenu, end the call with a final message
            const twiml = new twilio.twiml.VoiceResponse();
            twiml.play(invalid.m4a)

        }
    } else {
        // If the user entered an invalid option, return to the main menu
        const mainMenuOptions = phone_tree.submenu.map(option => option.label).join(' ');
        const twiml = new twilio.twiml.VoiceResponse();
        twiml.play(invalid.m4a)
        twiml.gather({ numDigits: 1, action: '/handle-key', method: 'POST' });
        res.send(twiml.toString());  // Send a response to return to the main menu
    }




};



///

function callNumber(forwardNumber, message) {
    const twiml = new twilio.twiml.VoiceResponse();

    // Say the message to the user
    twiml.say(message, { voice: 'alice' });

    // Dial the number with hold music
    const dial = twiml.dial({
        action: '/handle-call-end', // Endpoint to handle call completion (optional)
        method: 'POST',
    });

    // Add hold music during the connection
    dial.play(holdMusic); // Replace with the URL of your hold music file
    dial.number(forwardNumber);

    // Return the Twilio response
    return twiml.toString();
}




// Routes


module.exports = {createCall, normalCall}