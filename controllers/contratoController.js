const Contrato = require("../models/Contrato");
const path = require("path");
const fs = require("fs");

// Crear escritura con múltiples archivos PDF
exports.crearContrato = async (req, res) => {
  try {
    const contrato = new Contrato(req.body);

    // Guardar archivos si los hay
    if (req.files && req.files.length > 0) {
      contrato.archivos = req.files.map((file) => ({
        nombreOriginal: file.originalname,
        nombreGuardado: file.filename,
        ruta: `/uploads/${file.filename}`, // esta ruta quedará en Mongo
        tipo: file.mimetype,
      }));
    }

    await contrato.save();

    res.status(201).json({
      msg: "Contrato creado correctamente",
      contrato,
    });
  } catch (error) {
    console.error("Error al crear el contrato:", error);
    res.status(500).json({ msg: "Hubo un error en el servidor" });
  }
};

// Listar todas los contratos
exports.obtenerContratos = async (req, res) => {
  try {
    const contratos = await Contrato.find().sort({ createdAt: -1 });
    res.json(contratos);
  } catch (error) {
    console.error("Error al obtener los contratos:", error);
    res.status(500).json({ msg: "Hubo un error en el servidor" });
  }
};

// Eliminar contrato y sus archivos asociados
exports.eliminarContrato = async (req, res) => {
  try {
    const contrato = await Contrato.findById(req.params.id);

    if (!contrato) {
      return res.status(404).json({ msg: "Contrato no encontrado" });
    }

    // Borrar archivos del servidor
    contrato.archivos.forEach((file) => {
      const filePath = path.join(__dirname, "..", file.ruta);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });

    // Borrar de MongoDB
    await Contrato.findByIdAndDelete(req.params.id);

    res.json({ msg: "Contrato eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Hubo un error en el servidor");
  }
};
