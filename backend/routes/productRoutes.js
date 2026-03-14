const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

// 👉 Importer les fonctions depuis le controller
const {
  getProduits,
  addProduit,
  deleteProduit,
  updateProduit
} = require('../controllers/produitController');

// === CONFIGURATION MULTER ===
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads'); // attention, tu stockes ici, pas dans /uploads/products
  },
  filename: function (req, file, cb) {
    cb(null, 'produit-' + Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// === Routes ===

// GET tous les produits
router.get('/', getProduits);

// POST ajouter un produit (avec image)
router.post('/', upload.single('image'), addProduit);

// PUT modifier un produit
router.put('/:id', upload.single('image'), updateProduit);

// DELETE supprimer un produit
router.delete('/:id', deleteProduit);

module.exports = router;
