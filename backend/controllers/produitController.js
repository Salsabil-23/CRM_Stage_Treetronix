const Produit = require('../models/Product');
const path = require('path');
const fs = require('fs');

// Obtenir tous les produits
const getProduits = async (req, res) => {
  try {
    const produits = await Produit.find();
    res.status(200).json(produits);
  } catch (error) {
    console.error('Erreur lors du chargement des produits :', error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Ajouter un produit
const addProduit = async (req, res) => {
  try {
    const { nom, categorie, prix, stock } = req.body;
    let imagePath = null;

    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    const newProduit = new Produit({
      nom,
      categorie,
      prix,
      stock,
      image: imagePath
    });

    await newProduit.save();
    res.status(201).json(newProduit);
  } catch (error) {
    console.error("Erreur lors de l'ajout du produit :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Supprimer un produit par ID
const deleteProduit = async (req, res) => {
  const { id } = req.params;
  try {
    const produit = await Produit.findById(id);
    if (!produit) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    // Supprimer l'image associée si elle existe
    if (produit.image) {
      const imagePath = path.join(__dirname, '..', 'public', produit.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Produit.findByIdAndDelete(id);
    res.status(200).json({ message: "Produit supprimé avec succès" });
  } catch (error) {
    console.error('Erreur lors de la suppression du produit :', error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Modifier un produit par ID
const updateProduit = async (req, res) => {
  const { id } = req.params;
  const { nom, categorie, prix, stock } = req.body;

  try {
    const produit = await Produit.findById(id);
    if (!produit) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    // Supprimer l'ancienne image si nouvelle image est fournie
    if (req.file) {
      if (produit.image) {
        const oldImagePath = path.join(__dirname, '..', 'public', produit.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      produit.image = `/uploads/${req.file.filename}`;
    }

    produit.nom = nom || produit.nom;
    produit.categorie = categorie || produit.categorie;
    produit.prix = prix || produit.prix;
    produit.stock = stock || produit.stock;

    await produit.save();
    res.status(200).json(produit);
  } catch (error) {
    console.error("Erreur lors de la mise à jour du produit :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

module.exports = {
  getProduits,
  addProduit,
  deleteProduit,
  updateProduit
};
