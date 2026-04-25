require('dotenv').config();
const express = require('express');
const twilio = require('twilio');
const path = require('path');
const multer = require('multer');
const fs = require('fs');

const app = express();
const port = process.env.PORT || 3000;

// Twilio Client
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

//  Servir la carpeta "audios" como archivos públicos
const audioFolder = path.join(__dirname, 'audios');
if (!fs.existsSync(audioFolder)) {
    fs.mkdirSync(audioFolder); // Crear la carpeta si no existe
}
app.use('/audios', express.static(audioFolder));

//  Endpoint para subir archivos de audio (opcional)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'audios/'); // Guardar en la carpeta "audios"
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname); // Mantener el nombre original
    }
});
const upload = multer({ storage });

app.post('/upload', upload.single('audio'), (req, res) => {
    res.json({ message: 'Audio subido con éxito', filename: req.file.filename });
});

// 📞 Endpoint que Twilio usará para reproducir el audio
app.post('/twilio/voice', (req, res) => {
    res.set('Content-Type', 'text/xml');
    res.send(`
        <Response>
            <Play>https://localhost:3000/audios/MenuMain.m4a</Play>
        </Response>
    `);
});

//  Hacer una llamada y reproducir el audio
app.get('/call', async (req, res) => {
    try {
        const call = await client.calls.create({
            url: `https://localhost:3000/twilio/voice`,
            to: process.env.DESTINATION_PHONE_NUMBER,
            from: process.env.TWILIO_PHONE_NUMBER
        });

        res.send(`Llamada en curso: ${call.sid}`);
    } catch (error) {
        res.status(500).send(`Error al hacer la llamada: ${error.message}`);
    }
});

// 🚀 Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
