const Reclamation = require('../models/Reclamation');

// Obtenir toutes les réclamations (admin)
exports.getAllReclamations = async (req, res) => {
  try {
    const list = await Reclamation.find()
      .populate('userId', 'username')
      .populate('produitId', 'nom');
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obtenir les réclamations d’un utilisateur
exports.getUserReclamations = async (req, res) => {
  try {
    const userRecs = await Reclamation.find({ userId: req.params.userId })
      .populate('produitId', 'nom');
    res.json(userRecs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Créer une nouvelle réclamation
exports.createReclamation = async (req, res) => {
  try {
    const { produitId, userId, contenu } = req.body;

    if (!produitId || !userId || !contenu) {
      return res.status(400).json({ error: 'Champs manquants' });
    }

    const reclamation = new Reclamation({ produitId, userId, contenu });
    await reclamation.save();

    res.status(201).json(reclamation);
  } catch (err) {
    console.error('Erreur côté serveur:', err);
    res.status(500).json({ error: err.message });
  }
};

// Mettre à jour le statut d'une réclamation
exports.updateReclamation = async (req, res) => {
  try {
    const { statut } = req.body;
    if (!statut) {
      return res.status(400).json({ error: 'Statut requis' });
    }

    const reclamation = await Reclamation.findByIdAndUpdate(
      req.params.id,
      { statut },
      { new: true }
    ).populate('userId', 'username').populate('produitId', 'nom');

    if (!reclamation) {
      return res.status(404).json({ error: 'Réclamation non trouvée' });
    }

    res.json(reclamation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obtenir une réclamation par ID
exports.getReclamationById = async (req, res) => {
  try {
    const reclamation = await Reclamation.findById(req.params.id)
      .populate('produitId', 'nom')
      .populate('userId', 'username');

    if (!reclamation) {
      return res.status(404).json({ error: "Réclamation non trouvée" });
    }

    res.json(reclamation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// updateReclamation dans reclamationController.js
exports.updateUserReclamation = async (req, res) => {
  try {
    const { contenu } = req.body;
    if (!contenu) {
      return res.status(400).json({ error: 'Contenu  requis' });
    }

    const updated = await Reclamation.findByIdAndUpdate(
      req.params.id,
      { contenu },
      { new: true }
    ).populate('userId', 'username')
     .populate('produitId', 'nom');

    if (!updated) {
      return res.status(404).json({ error: 'Réclamation non trouvée' });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Supprimer une réclamation
exports.deleteReclamation = async (req, res) => {
  try {
    const deleted = await Reclamation.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Réclamation non trouvée' });
    }
    res.json({ message: 'Réclamation supprimée' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};