import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ← à ajouter
import { getProduits, deleteProduit } from "../services/productService";
import axios from "axios";
import "../assets/css/LeadList.css";
import "../assets/css/productlist.css";
import ConfirmModal from "../pages/ConfirmModal";
import "../assets/css/ConfirmModal.css"; 

const ProductList = () => {
    const currentUser = JSON.parse(localStorage.getItem("user"));
const isAdmin = currentUser?.email === "admin@gmail.com";

  const [produits, setProduits] = useState([]);
  const navigate = useNavigate(); // ← pour rediriger
  const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProductId, setSelectedProductId] = useState(null);
  
  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = () => {
    getProduits()
      .then((res) => setProduits(res.data))
      .catch((err) => console.error("Erreur chargement produits :", err));
  };
  const openDeleteModal = (id) => {
    setSelectedProductId(id);
    setIsModalOpen(true);
  };
const confirmDelete = () => {
  if (!selectedProductId) return;

  deleteProduit(selectedProductId)
    .then(() => {
      setProduits(produits.filter((p) => p._id !== selectedProductId));
      setIsModalOpen(false);
      setSelectedProductId(null);
    })
    .catch((err) => {
      console.error("Erreur suppression :", err);
      alert("Erreur lors de la suppression.");
    });
};


  const cancelDelete = () => {
    setIsModalOpen(false);
    setSelectedProductId(null);
  };

  return (
    <div className="lead-container">
      <h2 className="lead-title">Liste des produits</h2>
      

      {produits.length === 0 ? (
        <p className="empty-text">Aucun produit trouvé.</p>
      ) : (
        <div className="lead-list">
          {produits.map((p) => (
            <div key={p._id} className="lead-card">
              {p.image ? (
                <img
                  src={`http://localhost:5000${p.image}`}
                  alt={p.nom}
                  className="product-circle"
                />
              ) : (
                <div className="product-circle">{p.nom.charAt(0).toUpperCase()}</div>
              )}

              <h3>{p.nom}</h3>
              <p><b>Catégorie :</b> {p.categorie || "Non spécifiée"}</p>
              <p><b>Prix :</b> {p.prix} TND</p>
              <p><b>Stock :</b> {p.stock}</p>

              {isAdmin ? (
  <>
    <button
                  className="delete-btn"
                  onClick={() => openDeleteModal(p._id)}
                >
                  Supprimer
                </button>
    <div></div>
    <button
      className="edit-btn"
      onClick={() => navigate(`/produits/modifier/${p._id}`)}
    >
      Modifier
    </button>
  </>
) : (
  <button
  className="feedback-btn"
  onClick={() => navigate(`/produits/reclamer/${p._id}`)}
>
  Faire une réclamation
</button>

)}
            </div>
          ))}
        </div>
      )}
      <ConfirmModal
        isOpen={isModalOpen}
        message="Confirmer la suppression de ce lead ?"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
};

export default ProductList;
