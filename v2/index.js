const express = require("express");
const twilio = require("twilio");
const path = require("path");
const bodyParser = require("body-parser");

// 🔹 Configuración de Twilio
const twilioPhone = "+1340954096"; // Número de Twilio
const userPhone = "+573189584356";  // Número al que llamar
const accountSid = "0000000000000000000000000000000";
const authToken = "8000000000000000000000000000000";
const client = twilio(accountSid, authToken);

const app = express();
const PORT = 3000;

// Middleware para procesar datos POST
app.use(bodyParser.urlencoded({ extended: false }));

// Servir archivos de audio localmente
app.use("/audios", express.static(path.join(__dirname, "audios")));

// Ruta para Twilio (llamará y reproducirá el audio)
app.post("/ivr", (req, res) => {
    const twiml = new twilio.twiml.VoiceResponse();
    twiml.play("https://localhost:3000/audios/MenuMain.m4a"); // Cambiar con la URL real

    res.type("text/xml");
    res.send(twiml.toString());
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

// 🔹 Iniciar llamada automática
client.calls
  .create({
    url: "https://publicDomain/ivr", // Ruta con el audio
    to: userPhone,
    from: twilioPhone,
  })
  .then(call => console.log(`📞 Llamada iniciada: ${call.sid}`))
  .catch(error => console.error("❌ Error en la llamada:", error));
