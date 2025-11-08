const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const contratoController = require("../controllers/contratoController");
const verificarRol = require("../middlewares/authMiddleware"); //
const authMiddleware = require('../middlewares/authMiddleware');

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

// Listar contratos (TODOS los roles pueden)
router.get("/", contratoController.obtenerContratos);

//Solo admin o usuario pueden crear
router.post(
  "/",
  verificarRol(["Administrador", "auxiliar"]),
  upload.array("archivos"),
  contratoController.crearContrato
);

//Solo admin puede eliminar
router.delete(
  "/:id",
  verificarRol(["Administrador"]),
  contratoController.eliminarContrato
);

module.exports = router;
