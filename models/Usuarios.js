const mongoose = require('mongoose');

const UsuariosSchema = mongoose.Schema({
    nombrecompleto: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    rol: {
        type: String,
        enum: ["Administrador", "auxiliar", "invitado"],// se puede agregar más
        default: "usuario",
    },
    fechaCreacion: {
        type: Date,
        default: Date.now()
    }

});

module.exports = mongoose.model('Usuarios', UsuariosSchema);