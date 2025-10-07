const Prestamo = require('../models/Prestamo');
const Articulo = require('../models/Articulo');
const Solicitud = require('../models/Solicitud');

exports.getResumen = async (req, res) => {
    try {
        const totalArticulos = await Articulo.countDocuments();
        const totalSolicitudes = await Solicitud.countDocuments();
        const prestamosPendientes = await Prestamo.countDocuments({ entregado: "No" });
        const entregados = await Prestamo.countDocuments({ entregado: "Si" });
        res.json({
            totalArticulos,
            totalSolicitudes,
            prestamosPendientes,
            entregados,
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Hubo un error al obtener los datos del dashboard.');
    }
};