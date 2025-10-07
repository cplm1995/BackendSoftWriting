const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const contratoController = require("../controllers/contratoController");

// Configuración de almacenamiento con multer
const storage = multer.diskStorage({
  destination: "./uploads", // se guarda en la carpeta uploads
  filename: (req, file, cb) => {
    const nombre = Date.now() + "-" + file.originalname;
    cb(null, nombre);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Solo se permiten archivos PDF"), false);
    }
  },
});

// ========================
// Endpoints
// ========================

// Crear escritura con carga de PDFs
router.post("/", upload.array("archivos"), contratoController.crearContrato);

// Listar escrituras
router.get("/", contratoController.obtenerContratos);

// Eliminar escritura por ID
router.delete("/:id", contratoController.eliminarContrato);

module.exports = router;
