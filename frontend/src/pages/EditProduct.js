import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ModifierProduit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // ✅ Vérification rôle admin
  const currentUser = JSON.parse(localStorage.getItem('user'));
  const isAdmin = currentUser?.email === 'admin@gmail.com';

  // 🟢 Hooks en haut — toujours avant conditions
  const [form, setForm] = useState({
    nom: '',
    description: '',
    prix: '',
    stock: '',
    categorie: '',
    image: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:5000/api/produits`)
      .then(res => {
        const produit = res.data.find(p => p._id === id);
        if (produit) setForm(produit);
      })
      .catch(err => console.error('Erreur chargement produit:', err));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (let key in form) {
      if (key !== 'image') formData.append(key, form[key]);
    }
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      await axios.put(`http://localhost:5000/api/produits/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage("✅ Produit modifié !");
      setTimeout(() => navigate('/produits'), 2000);
    } catch (err) {
      console.error("Erreur modification :", err);
      setMessage("Échec de la modification.");
    }
  };

  // 🔒 Protection : uniquement visible pour l'admin
  if (!isAdmin) {
    return <p style={{ color: 'red', fontWeight: 'bold' }}>⛔ Accès refusé. Vous n'avez pas les droits.</p>;
  }

  return (
    <div className="edit-product-container">
      <h2>Modifier Produit</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input name="nom" value={form.nom} onChange={handleChange} placeholder="Nom" required />
        <input name="description" value={form.description} onChange={handleChange} placeholder="Description" />
        <input type="number" name="prix" value={form.prix} onChange={handleChange} placeholder="Prix" required />
        <input type="number" name="stock" value={form.stock} onChange={handleChange} placeholder="Stock" />
        <input name="categorie" value={form.categorie} onChange={handleChange} placeholder="Catégorie" />
        <input type="file" onChange={handleFileChange} accept="image/*" />
        <button type="submit">Enregistrer</button>
      </form>
      {message && <p style={{ color: message.startsWith('✅') ? 'green' : 'red', fontWeight: 'bold' }}>{message}</p>}
    </div>
  );
};

export default ModifierProduit;