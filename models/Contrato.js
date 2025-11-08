const mongoose = require("mongoose");

const ContratoSchema = new mongoose.Schema({
  municipio: {
    type: String,
    required: true,
    trim: true,
  },
  numerocontrato: {
    type: String,
    required: true,
    unique: true, // opcional si no quieres duplicados
  },
  clasecontrato: {
    type: String,
    required: true,
  },
  comodante: {
    type: String,
    required: true,
  },
  comodatario: {
    type: String,
    required: true,
  },
  tipodocumento: {
    type: String,
    required: true,
  },
  numerodocumento: {
    type: String, // mejor string que number
    required: true,
  },
  objeto: {
    type: String,
    required: true,
  },
  plazo: {
    type: String,
    required: true,
  },
  prorroga: {
    type: String,
  },
  fecha: {
    type: Date,
    required: true,
  },
  archivos: [
    {
      nombreOriginal: { type: String },
      nombreGuardado: { type: String },
      ruta: { type: String },
      tipo: { type: String },
    },
  ],
  fechaCreacion: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.models.Contrato || mongoose.model("Contrato", ContratoSchema);