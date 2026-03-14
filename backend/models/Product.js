const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  description: { type: String },
  prix: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  categorie: { type: String },
  image: { type: String },  // <-- Ajout du champ image (URL / chemin)
  dateAjout: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);
