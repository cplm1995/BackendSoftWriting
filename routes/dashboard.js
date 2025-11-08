const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

// Ruta para obtener el dashboard
router.get('/resumen', dashboardController.getResumen);

module.exports = router;