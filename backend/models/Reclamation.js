const mongoose = require('mongoose');

const reclamationSchema = new mongoose.Schema({
  produitId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  contenu: { type: String, required: true },
  date: { type: Date, default: Date.now },
  statut: { type: String, enum: ['en attente', 'traitée'], default: 'en attente' }
});

module.exports = mongoose.model('Reclamation', reclamationSchema);