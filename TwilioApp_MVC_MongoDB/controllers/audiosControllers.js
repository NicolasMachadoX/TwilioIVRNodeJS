

const getAudio = async (req, res) => {
  try {
    const db = client.db(dbConfig.dbName);
    const collection = db.collection("audios");

    // Obtener el `id` del audio desde la URL
    const { filename } = req.params;

    // Buscar el audio en MongoDB por su ID
    const audio = await collection.findOne(filename);

    if (!audio) {
      return res.status(404).json({ message: "Audio no encontrado" });
    }

    // Configurar el tipo de contenido
    res.set("Content-Type", "audio/m4a");
    res.send(audio.data); // Enviar los datos binarios del audio
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Ha ocurrido un error" });
  }
};

module.exports = { getAudio };
