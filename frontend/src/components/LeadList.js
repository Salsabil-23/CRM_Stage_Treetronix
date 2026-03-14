import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/LeadList.css";
import "../assets/css/style.css"; 
import ConfirmModal from "../pages/ConfirmModal";
import "../assets/css/ConfirmModal.css"; 

const LeadList = () => {
  const [leads, setLeads] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [message, setMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  
  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = () => {
    axios
      .get("http://localhost:5000/api/leads")
      .then((res) => setLeads(res.data))
      .catch((err) => console.error("Erreur chargement leads", err));
  };
  const openDeleteModal = (id) => {
    setSelectedLeadId(id);
    setIsModalOpen(true);
  };
  const confirmDelete = () => {
    if (!selectedLeadId) return;

    axios
      .delete(`http://localhost:5000/api/leads/${selectedLeadId}`)
      .then(() => {
        setLeads(
          leads.filter((rec) => rec._id !== selectedLeadId)
        );
        setIsModalOpen(false);
        setSelectedLeadId(null);
      })
      .catch((err) => {
        console.error("Erreur suppression :", err);
        alert("Erreur lors de la suppression.");
      });
  };

  const cancelDelete = () => {
    setIsModalOpen(false);
    setSelectedLeadId(null);
  };

  const startEdit = (lead) => {
    setEditing(lead._id);
    setForm(lead);
  };

  const cancelEdit = () => {
    setEditing(null);
    setForm({});
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveEdit = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/leads/${editing}`,
        form
      );
      setLeads(leads.map((l) => (l._id === editing ? res.data : l)));
      setMessage("✅ Modifié !");
      cancelEdit();
    } catch (err) {
      console.error(err);
      setMessage("❌ Erreur modification");
    }
  };

  const filteredLeads =
    filter === "all" ? leads : leads.filter((l) => l.statut === filter);

  return (
    <div className="lead-container">
      <h2 className="lead-title">Liste des Leads</h2>

      <div className="lead-filter">
        <label>Filtrer :</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">Tous</option>
          <option value="nouveau">Nouveau</option>
          <option value="contacté">Contacté</option>
          <option value="converti">Converti</option>
          <option value="abandonné">Abandonné</option>
        </select>
      </div>

      {message && <p className="lead-message">{message}</p>}

      <div className="lead-list">
        {filteredLeads.map((lead) =>
          editing === lead._id ? (
            <div className="lead-card edit" key={lead._id}>
              <input name="nom" value={form.nom} onChange={handleChange} />
              <input name="email" value={form.email} onChange={handleChange} />
              <input
                name="telephone"
                value={form.telephone}
                onChange={handleChange}
              />
              <input name="source" value={form.source} onChange={handleChange} />
              <div>
              <select name="statut" value={form.statut} onChange={handleChange}>
                <option value="nouveau">Nouveau</option>
                <option value="contacté">Contacté</option>
                <option value="converti">Converti</option>
                <option value="abandonné">Abandonné</option>
              </select>
              </div>
              <textarea className="textareaEditLead"
                name="note"
                value={form.note}
                onChange={handleChange}
                placeholder="Note..."
              />
              <div className="lead-actions">
                <button onClick={saveEdit}>💾 Enregistrer</button>
                <button className="delete" onClick={cancelEdit}>❌ Annuler</button>
              </div>
            </div>
          ) : (
            <div className="lead-card" key={lead._id}>
              <h3>{lead.nom}</h3>
              <p>📧 {lead.email}</p>
              <p>📞 {lead.telephone}</p>
              <p>🧭 Source : {lead.source}</p>
              <p>📌 Statut : <strong>{lead.statut}</strong></p>
              <p>📝 {lead.note}</p>
              <div className="lead-actions">
                <button className="edit" onClick={() => startEdit(lead)}>✏ Modifier</button>
                <button
                  className="delete"
                  onClick={() => openDeleteModal(lead._id)}
                >
                  Supprimer
                </button>
              </div>
            </div>
          )
        )}
        <ConfirmModal
        isOpen={isModalOpen}
        message="Confirmer la suppression de ce lead ?"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    
      </div>
    </div>
  );
};

export default LeadList;
