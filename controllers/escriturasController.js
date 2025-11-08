const Escritura = require("../models/Escritura");
const path = require("path");
const fs = require("fs");

// Crear escritura con múltiples archivos PDF
exports.crearEscritura = async (req, res) => {
  try {
    const escritura = new Escritura(req.body);

    // Guardar archivos si los hay
    if (req.files && req.files.length > 0) {
      escritura.archivos = req.files.map((file) => ({
        nombreOriginal: file.originalname,
        nombreGuardado: file.filename,
        ruta: `/uploads/${file.filename}`, // esta ruta quedará en Mongo
        tipo: file.mimetype,
      }));
    }

    await escritura.save();

    res.status(201).json({
      msg: "Escritura creada correctamente",
      escritura,
    });
  } catch (error) {
    console.error("Error al crear escritura:", error);
    res.status(500).json({ msg: "Hubo un error en el servidor" });
  }
};

// Listar todas las escrituras
exports.obtenerEscrituras = async (req, res) => {
  try {
    const escrituras = await Escritura.find().sort({ createdAt: -1 });
    res.json(escrituras);
  } catch (error) {
    console.error("Error al obtener escrituras:", error);
    res.status(500).json({ msg: "Hubo un error en el servidor" });
  }
};

// Eliminar escritura y sus archivos asociados
exports.eliminarEscritura = async (req, res) => {
  try {
    const escritura = await Escritura.findById(req.params.id);

    if (!escritura) {
      return res.status(404).json({ msg: "Escritura no encontrada" });
    }

    // Borrar archivos del servidor
    escritura.archivos.forEach((file) => {
      const filePath = path.join(__dirname, "..", file.ruta);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });

    // Borrar de MongoDB
    await Escritura.findByIdAndDelete(req.params.id);

    res.json({ msg: "Escritura eliminada correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Hubo un error en el servidor");
  }
};
