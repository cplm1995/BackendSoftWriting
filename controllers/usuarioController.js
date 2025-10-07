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

/*exports.actualizarEmpleado = async (req, res) => {

    try {
        const { fullName, userName, address, telephone, email, password, rol } = req.body;
        let empleado = await Empleado.findById(req.params.id);

        if(!empleado){
            res.status(404).json({msg: 'No existe producto'})
        }

        empleado.fullName = fullName;
        empleado.userName = userName;
        empleado.address = address;
        empleado.telephone = telephone;
        empleado.email = email;
        empleado.password = password;
        empleado.rol = rol;

        empleado = await Empleado.findOneAndUpdate({_id:req.params.id},empleado,{new: true})
        res.json(empleado);

    } catch (error) {
        console.log(error);
        res.status(500).send('Hubo un error');
    }
}*/

/*exports.obtenerEmpleados = async (req, res) => {

    try {
        let empleado = await Empleado.findById(req.params.id);

        if(!empleado){
            res.status(404).json({msg: 'No existe empleado'})
        }
        res.json(empleado);

    } catch (error) {
        console.log(error);
        res.status(500).send('Hubo un error');
    }
}*/

/*exports.eliminarUsers= async (req, res) => {

    try {
        let empleado = await Empleado.findById(req.params.id);

        if(!empleado){
            res.status(404).json({msg: 'No existe Usuario'})
        }

        await Empleado.findByIdAndDelete(req.params.id);
        res.json({msg: 'Empleado eliminado con éxito'});

    } catch (error) {
        console.log(error);
        res.status(500).send('Hubo un error');
    }
}*/