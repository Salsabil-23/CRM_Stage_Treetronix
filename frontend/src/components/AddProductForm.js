import React, { useState } from 'react';
import axios from 'axios'; // pour l'upload avec FormData
import '../assets/css/productlist.css'; // assure-toi que ce fichier contient le CSS que tu m'as envoyé

const AddProductForm = ({ onProduitAjoute }) => {
  // 🟢 Hooks en haut — TOUJOURS
  const [form, setForm] = useState({
    nom: '', description: '', prix: '', stock: '', categorie: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState('');

  // ✅ Récupération de l'utilisateur connecté
  const currentUser = JSON.parse(localStorage.getItem('user'));
  const isAdmin = currentUser?.email === 'admin@gmail.com';

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('nom', form.nom);
    formData.append('description', form.description);
    formData.append('prix', form.prix);
    formData.append('stock', form.stock);
    formData.append('categorie', form.categorie);
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      await axios.post('http://localhost:5000/api/produits', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setForm({ nom: '', description: '', prix: '', stock: '', categorie: '' });
      setImageFile(null);
      setMessage('✅ Produit ajouté avec succès !');
      setTimeout(() => setMessage(''), 3000);

      if (typeof onProduitAjoute === 'function') {
        onProduitAjoute();
      }
    } catch (error) {
      console.error('Erreur ajout produit:', error);
      setMessage('❌ Erreur lors de l\'ajout du produit');
    }
  };

  // 🔒 Si ce n'est pas un admin, on ne montre rien
  if (!isAdmin) return null;

  return (
    <div className="add-product-form-container">
      {/* 🟢 Formulaire d'ajout de produit */}
    <form onSubmit={handleSubmit} encType="multipart/form-data">
      <h3>Ajouter un produit</h3>

      <input name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} required />
      <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <input name="prix" type="number" placeholder="Prix" value={form.prix} onChange={handleChange} required />
      <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} />
      <input name="categorie" placeholder="Catégorie" value={form.categorie} onChange={handleChange} />
      <input type="file" accept="image/*" onChange={handleFileChange} />

      <button type="submit">Ajouter</button>

      {message && (
        <p style={{ color: message.startsWith('✅') ? 'green' : 'red', fontWeight: 'bold' }}>
          {message}
        </p>
      )}
    </form>
    </div>
  );
};

export default AddProductForm;