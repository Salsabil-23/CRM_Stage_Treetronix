import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function EditProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    photo: null
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/api/users/profile/${id}`)
      .then(res => {
        setFormData({
          username: res.data.username,
          email: res.data.email,
          photo: null // Ne pas pré-remplir le champ fichier
        });
      })
      .catch(err => console.error('Erreur chargement:', err));
  }, [id]);

  const handleChange = (e) => {
    if (e.target.name === 'photo') {
      setFormData({ ...formData, photo: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('username', formData.username);
    data.append('email', formData.email);
    if (formData.photo) {
      data.append('photo', formData.photo);
    }

    try {
        console.log('ID utilisé pour la mise à jour :', id);

      await axios.put(`http://localhost:5000/api/users/update/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      // Rechargement des données à jour
      const updatedUser = await axios.get(`http://localhost:5000/api/users/profile/${id}`);
      localStorage.setItem('user', JSON.stringify(updatedUser.data));

      alert('✅ Profil mis à jour avec succès');
      navigate('/profile');
    } catch (err) {
      console.error('Erreur lors de la mise à jour :', err.response?.data || err.message);
      alert(`❌ Erreur mise à jour : ${err.response?.data?.message || err.message}`);

    }
  };

  return (
    <div className="profile-container">
      <form onSubmit={handleSubmit} className="profile-card" encType="multipart/form-data">
        <h2>Modifier le profil</h2>

        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="file"
          name="photo"
          accept="image/*"
          onChange={handleChange}
        />

        <button type="submit">Enregistrer</button>
      </form>
    </div>
  );
}

export default EditProfile;
