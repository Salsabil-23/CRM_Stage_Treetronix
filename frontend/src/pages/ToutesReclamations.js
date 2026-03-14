import React, { useEffect, useState } from "react";
import axios from "axios";
import ConfirmModal from "./ConfirmModal";
import "../assets/css/style.css"; 

const AdminReclamationsList = () => {
  const [reclamations, setReclamations] = useState([]);
  const [message, setMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReclamationId, setSelectedReclamationId] = useState(null);

  useEffect(() => {
    fetchReclamations();
  }, []);

  const fetchReclamations = () => {
    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    if (!user || user.email !== "admin@gmail.com") {
      setMessage("⛔ Accès refusé. Réservé à l'administrateur.");
      return;
    }

    axios
      .get("http://localhost:5000/api/reclamations")
      .then((res) => {
        setReclamations(res.data);
      })
      .catch((err) => {
        console.error("Erreur récupération :", err);
        setMessage("❌ Erreur lors de la récupération des réclamations.");
      });
  };

  const traiterReclamation = (id) => {
    axios
      .put(`http://localhost:5000/api/reclamations/${id}`, {
        statut: "traitée",
      })
      .then(() => {
        setReclamations(
          reclamations.map((rec) =>
            rec._id === id ? { ...rec, statut: "traitée" } : rec
          )
        );
      })
      .catch((err) => {
        console.error("Erreur mise à jour :", err);
        alert("Erreur lors de la mise à jour du statut.");
      });
  };

  const openDeleteModal = (id) => {
    setSelectedReclamationId(id);
    setIsModalOpen(true);
  };

  const confirmDelete = () => {
    if (!selectedReclamationId) return;

    axios
      .delete(`http://localhost:5000/api/reclamations/${selectedReclamationId}`)
      .then(() => {
        setReclamations(
          reclamations.filter((rec) => rec._id !== selectedReclamationId)
        );
        setIsModalOpen(false);
        setSelectedReclamationId(null);
      })
      .catch((err) => {
        console.error("Erreur suppression :", err);
        alert("Erreur lors de la suppression.");
      });
  };

  const cancelDelete = () => {
    setIsModalOpen(false);
    setSelectedReclamationId(null);
  };

  if (message) return <p className="error">{message}</p>;

  return (
    <div className="lead-container">
      <h2 className="products-title">Liste des Réclamations</h2>
      {reclamations.length === 0 ? (
        <p>Aucune réclamation trouvée.</p>
      ) : (
        <div className="products-grid">
          {reclamations.map((r) => (
            <div className="product-card" key={r._id}>
              <p><strong>Produit :</strong> {r.produitId?.nom || "Inconnu"}</p>
              <p><strong>Utilisateur :</strong> {r.userId?.username || "❓Inconnu"}</p>
              <p><strong>Contenu :</strong> {r.contenu}</p>
              <p><strong>Date :</strong> {new Date(r.date).toLocaleString()}</p>
              <p><strong>Statut :</strong> {r.statut}</p>

              <div className="lead-actions">
                {r.statut !== "traitée" && (
                  <button className="edit" onClick={() => traiterReclamation(r._id)}>
                    Traiter
                  </button>
                )}
                <button
                  className="delete"
                  onClick={() => openDeleteModal(r._id)}
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={isModalOpen}
        message="Confirmer la suppression de cette réclamation ?"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
};

export default AdminReclamationsList;
