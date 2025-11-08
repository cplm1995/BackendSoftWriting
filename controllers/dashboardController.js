const Escritura = require('../models/Escritura');
const Contrato = require('../models/Contrato');

exports.getResumen = async (req, res) => {
    try {
        const totalEscrituras = await Escritura.countDocuments();
        const totalContratos = await Contrato.countDocuments();
        res.json({
            totalEscrituras,
            totalContratos
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Hubo un error al obtener los datos del dashboard.');
    }
};