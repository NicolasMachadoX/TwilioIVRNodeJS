const express = require('express');
const twilio = require('twilio');

const app = express();
const port = 7000;

// Reemplaza con tus credenciales de Twilio
const twilioPhone = "+112343544546";
const accountSid = '000000000000000000000000000000000';
const authToken = '000000000000000000000000000000000';
const client = twilio(accountSid, authToken);

// Middleware para registrar solicitudes entrantes
app.use((req, res, next) => {
    console.log(`Solicitud recibida: ${req.method} ${req.url}`);
    next();
});

// Middleware para agregar el encabezado ngrok-skip-browser-warning
app.use((req, res, next) => {
    res.setHeader('ngrok-skip-browser-warning', 'true'); // Agregar el encabezado
    next();
});

// Ruta para hacer la llamada
app.get('/call', async (req, res) => {
    try {
        console.log('Iniciando llamada...');
        const call = await client.calls.create({
            url: 'https://6ba4-190-13-57-236.ngrok-free.app/audios/MainMenu.m4a', // URL pública de la ruta /audio
            to: '+57312334554', // Número al que se llamará
            from: twilioPhone // Número de Twilio
        });

        console.log(`Llamada realizada con SID: ${call.sid}`);
        res.send('Llamada realizada con éxito');
    } catch (error) {
        console.error('Error al realizar la llamada:', error);
        res.status(500).send('Error al realizar la llamada');
    }
});

// Ruta para generar TwiML y reproducir el audio
app.get('/audio', (req, res) => {
    try {
        console.log('Generando TwiML...');
        const twiml = new twilio.twiml.VoiceResponse();
        const audioUrl = 'https://6ba4-190-13-57-236.ngrok-free.app/audios/MainMenu.m4a'; // URL corregida
        twiml.play(audioUrl); // Reproducir el archivo de audio

        console.log('TwiML generado:', twiml.toString());
        res.type('text/xml');
        res.send(twiml.toString());
    } catch (error) {
        console.error('Error al generar TwiML:', error);
        res.status(500).send('Error al generar TwiML');
    }
});

// Servir archivos estáticos (como el audio)
app.use('/audios', express.static(__dirname + '/audios')); // Ruta corregida

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});