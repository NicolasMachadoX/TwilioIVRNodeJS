const express = require('express');
const twilio = require('twilio');

const app = express();
const port = 3000;

// Reemplaza con tus credenciales de Twilio
const twilioPhone = "+12334454556"
// Obtener las credenciales de Twilio desde las variables de entorno
const accountSid = '000000000000000000000000000000000';
const authToken = '000000000000000000000000000000000';
const client = twilio(accountSid, authToken);

// Ruta para hacer la llamada
app.get('/call', async (req, res) => {
    try {
        const call = await client.calls.create({
            url: 'http://tu-servidor-publico.com/audio', // URL pública del archivo de audio
            to: '+573134546567', // Número al que se llamará
            from: twilioPhone // Número de Twilio
        });

        console.log(`Llamada realizada: ${call.sid}`);
        res.send('Llamada realizada con éxito');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al realizar la llamada');
    }
});

// Ruta para servir el archivo de audio
app.get('/audio', (req, res) => {
    res.sendFile(__dirname + '/audios/MainMenu.m4a');
});

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});