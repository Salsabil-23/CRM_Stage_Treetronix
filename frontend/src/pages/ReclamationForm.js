import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ReclamationForm = () => {
  const { id: produitId } = useParams();
  const currentUser = JSON.parse(localStorage.getItem('user'));
  const userId = currentUser._id || currentUser.id;
console.log("👤 Utilisateur connecté :", currentUser);
console.log("ENVOI :", { produitId, userId});
  const [contenu, setContenu] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!produitId || !userId || !contenu) {
    console.warn("❌ Données manquantes :", { produitId, userId, contenu });
    setMessage("❌ Veuillez remplir tous les champs requis.");
    return;
  }

  try {
    await axios.post('http://localhost:5000/api/reclamations', {
      produitId,
      userId,
      contenu
    });
    setMessage('✅ Réclamation envoyée avec succès.');
    setContenu('');
  } catch (err) {
    const error = err.response?.data?.error || err.message;
    console.error("Erreur complète :", error);
    setMessage(`❌ Erreur lors de l’envoi : ${error}`);
  }
};
  return (
    <div className="feedback">
      <center><h2>Réclamation sur le produit</h2></center>
      
      <form onSubmit={handleSubmit}>
        <textarea
        class="textarea"
          rows="4"
          placeholder="Expliquez votre réclamation..."
          value={contenu}
          onChange={(e) => setContenu(e.target.value)}
          required
        ></textarea>
        <button type="submit">Envoyer</button>
        
      </form>
      {message && <p style={{ fontWeight: 'bold' }}>{message}</p>}
    </div>
  );
};

export default ReclamationForm;