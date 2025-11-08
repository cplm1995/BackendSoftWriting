const express = require('express');
const cors = require('cors');
const conectarDB = require('./config/db');

const app = express();

// Middlewares primero
app.use(cors());
app.use(express.json());

// Conectar DB
conectarDB();


//Rutas para cargar
app.use('/uploads', express.static('uploads')); //Servimos los pdf de forma publica
app.use('/api/escrituras', require('./routes/escritura'));
app.use('/api/contratos', require('./routes/contrato'));
app.use('/api/usuarios', require('./routes/usuario'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/auth', require('./routes/auth'));


app.get("/download/:file", (req, res) => {
  const file = req.params.file;
  const filePath = path.join(__dirname, "uploads", file);
  res.download(filePath); // Fuerza la descarga
});



app.listen(4000, () => {
  console.log('🚀 El servidor está corriendo en el puerto 4000');
});
