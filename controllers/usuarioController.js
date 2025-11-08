const Usuario = require("../models/Usuarios");

exports.crearUsuario = async (req, res) => {
    
    
    try {
        let usuario;
        
        //Creamos nuestro producto
        usuario = new Usuario(req.body);

        await usuario.save();
        res.send(usuario);



    } catch (error) {
        console.log(error);
        res.status(500).send('Hubo un error');
    }
}

exports.obtenerUsuarios = async (req, res) => {
    
    try {
        
        const usuario = await Usuario.find();
        res.json(usuario)

    } catch (error) {
        console.log(error);
        res.status(500).send('Hubo un error');
    }
}

exports.eliminarUsers= async (req, res) => {

    try {
        let usuario = await Usuario.findById(req.params.id);

        if(!usuario){
            res.status(404).json({msg: 'No existe Usuario'})
        }

        await Usuario.findByIdAndDelete(req.params.id);
        res.json({msg: 'Usuario eliminado con éxito'});

    } catch (error) {
        console.log(error);
        res.status(500).send('Hubo un error');
    }
}