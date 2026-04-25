require("dotenv").config();
const express = require("express");
const twilio = require("twilio");
const path = require("path");

const app = express();
const PORT = 4000;

// Twilio Config
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// Servir archivos estáticos (audios)
app.use("/audios", express.static(path.join(__dirname, "audios")));

// Ruta para responder con TwiML (XML que Twilio necesita)
app.post("/ivr", (req, res) => {
    const twiml = new twilio.twiml.VoiceResponse();
    twiml.play(`https://disclaimer-coal-similar-choice.trycloudflare.com/audios/mainMenu.m4a`);
    
    res.type("text/xml");
    res.send(twiml.toString());
});

// Ruta para hacer la llamada
app.post("/call", async (req, res) => {
    try {
        const call = await client.calls.create({
            url: "https://disclaimer-coal-similar-choice.trycloudflare.com/ivr", // ✅ ESTA URL DEBE SER POST
            to: process.env.USER_PHONE_NUMBER,
            from: process.env.TWILIO_PHONE_NUMBER,
            method: "POST" // ✅ Asegura que Twilio haga la petición con POST
        });
        res.send(`Llamada en progreso: ${call.sid}`);
    } catch (error) {
        res.status(500).send(`Error al llamar: ${error.message}`);
    }
});


// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
