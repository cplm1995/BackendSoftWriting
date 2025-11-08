const mongoose = require("mongoose");

const EscrituraSchema = new mongoose.Schema(
  {
    municipio: {
      type: String,
      required: true,
    },
    numeroEscritura: {
      type: String,
      required: true,
    },
    fecha: {
      type: Date,
      required: true,
    },
    naturalezaActo: {
      type: String,
      required: true,
    },
    otorgadaPor: {
      type: String,
      required: true,
    },
    aFavorDe: {
      type: String,
      required: true,
    },
    numeroNotaria: {
      type: String,
      required: true,
    },
    sedeNotaria: {
      type: String,
      required: true,
    },
    tipoInmueble: {
      type: String,
      required: true,
    },
    sede: {
      type: String,
      required: true,
    },

    //Campo para los archivos PDF
    archivos: [
      {
        nombreOriginal: { type: String },
        nombreGuardado: { type: String },
        ruta: { type: String },
        tipo: { type: String },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Escritura", EscrituraSchema);
