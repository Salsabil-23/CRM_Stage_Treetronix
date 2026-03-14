import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../assets/css/productlist.css';

const MesReclamations = () => {
  const currentUser = JSON.parse(localStorage.getItem('user'));
  const userId = currentUser._id || currentUser.id;
  const [reclamations, setReclamations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/reclamations/user/${userId}`)
      .then(res => setReclamations(res.data))
      .catch(err => console.error('❌ Erreur chargement réclamations :', err));
  }, [userId]);

  // 🔴 Suppression
  const handleDelete = async (id) => {
    const confirm = window.confirm("Voulez-vous vraiment supprimer cette réclamation ?");
    if (!confirm) return;

    try {
      await axios.delete(`http://localhost:5000/api/reclamations/${id}`);
      setReclamations(reclamations.filter(r => r._id !== id));
    } catch (err) {
      alert("Erreur lors de la suppression !");
    }
  };

  // 🟡 Redirection modification
  const handleEdit = (id) => {
    navigate(`/reclamations/edit/${id}`);
  };

  return (
    <div className="lead-container">
      <h2 className="products-title">Mes réclamations</h2>
      {reclamations.length === 0 ? (
        <p>Aucune réclamation pour le moment.</p>
      ) : (
        <div className="products-grid">
          {reclamations.map(r => (
            <div key={r._id} className="product-card">
              <h3>Réclamation</h3>
              <b>Produit :</b> {r.produitId?.nom || 'Inconnu'} <br />
              <b>Contenu :</b> {r.contenu} <br />
              <b>Statut :</b> {r.statut} <br />
              <b>Date :</b> {new Date(r.date).toLocaleString()} <br />

              {/* 🟢 Boutons actions */}
              <div style={{ marginTop: "10px" }}>
                <button
                  onClick={() => handleEdit(r._id)}
                  style={{
                    marginRight: "10px",
                    backgroundColor: "#4CAF50",
                    color: "white",
                    padding: "5px 10px",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer"
                  }}
                >
                  📝 Modifier
                </button>
                <button
                  onClick={() => handleDelete(r._id)}
                  style={{
                    backgroundColor: "#f44336",
                    color: "white",
                    padding: "5px 10px",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer"
                  }}
                >
                  🗑 Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MesReclamations;