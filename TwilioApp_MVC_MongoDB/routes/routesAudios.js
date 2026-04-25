const {Router} = require('express')
const { getAudio} = require('../controllers/audiosControllers')

const router = Router();

router.get("/:filename",getAudio )

router.get("/file/:filename", async (req, res) => {
    try {
      const { filename } = req.params; // Obtener el nombre del archivo de la URL
      const audio = await audios.findOne({ filename });
  
      if (!audio) {
        return res.status(404).json({ error: "Archivo no encontrado" });
      }
  
      res.set("Content-Type", "audio/m4a"); // Configurar el tipo de contenido
      res.send(audio.data); // Enviar los datos binarios del audio
    } catch (error) {
      res.status(500).json({ error: "Error al recuperar el archivo" });
    }
  });
  
module.exports = router;