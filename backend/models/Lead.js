// models/Lead.js
const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, required: true, lowercase: true },
  telephone: { type: String },
  source: { type: String }, // Exemple : "site web", "réseaux sociaux"
  statut: { type: String, enum: ['nouveau', 'contacté', 'converti', 'abandonné'], default: 'nouveau' },
  note: { type: String },
  dateAjout: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Lead', leadSchema);