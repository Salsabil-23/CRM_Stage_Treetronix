import React, { useState } from 'react';
import axios from 'axios';

const AddLeadForm = () => {
  const [lead, setLead] = useState({
    nom: '',
    email: '',
    telephone: '',
    source: '',
    note: '',
    statut: 'nouveau',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setLead({ ...lead, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/leads', lead);
      setMessage('✅ Lead ajouté avec succès');
      setLead({ nom: '', email: '', telephone: '', source: '', note: '', statut: 'nouveau' });
    } catch (err) {
      setMessage('❌ Erreur lors de l’ajout');
    }
  };

  return (
    <div className="add-product-form-container">
    <form onSubmit={handleSubmit}>
      <h3>Ajouter un Lead</h3>
      <input name="nom" placeholder="Nom" value={lead.nom} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={lead.email} onChange={handleChange} required />
      <input name="telephone" placeholder="Téléphone" value={lead.telephone} onChange={handleChange} />
      <input name="source" value={lead.source} onChange={handleChange} placeholder="Source" />
    <textarea className="textareaAddLead" name="note" value={lead.note} onChange={handleChange} placeholder="Note..." />
    
      <select name="statut" value={lead.statut} onChange={handleChange}>
        <option value="nouveau">Nouveau</option>
        <option value="contacté">Contacté</option>
        <option value="converti">Converti</option>
        <option value="abandonné">Abandonné</option>
      </select>
      
      <div className='lead-actions'><button type="submit">Ajouter</button></div>
      {message && <p>{message}</p>}
    </form>
    </div>
  );
};

export default AddLeadForm;
