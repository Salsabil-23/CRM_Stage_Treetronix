import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/style.css"; // assure-toi que ce fichier contient le CSS que tu m'as envoyé
import "../assets/css/listusers.css";

function UsersList() {
  const [users, setUsers] = useState([]);
  const currentUser = JSON.parse(localStorage.getItem("user"));
  const isAdmin = currentUser?.email === "admin@gmail.com";

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios
      .get("http://localhost:5000/api/users/all")
      .then((res) => {
        console.log("Données récupérées :", res.data);
        setUsers(res.data);
      })
      .catch((err) => console.error("Erreur chargement utilisateurs:", err));
  };

  const handleDelete = (id) => {
    if (id === currentUser._id) {
      return alert("Vous ne pouvez pas vous supprimer vous-même !");
    }

    if (window.confirm("Confirmer la suppression de cet utilisateur ?")) {
      axios
        .delete(`http://localhost:5000/api/users/delete/${id}`)
        .then(() => {
          fetchUsers();
        })
        .catch((err) => {
          console.error("Erreur suppression:", err);
          alert("Erreur lors de la suppression.");
        });
    }
  };

  return (
    <div className="users-container">
      <h2 className="users-title">Liste des utilisateurs</h2>

      {users.length === 0 ? (
        <p className="empty-text">Aucun utilisateur trouvé.</p>
      ) : (
        <div className="users-grid">
          {users.map((user) => (
            <div key={user._id} className="user-card">
              {user.photo ? (
                <img
                  src={`http://localhost:5000${user.photo}`}
                  alt={user.username}
                  className="avatar-img"
                />
              ) : (
                <div className="avatar-circle">
                  {user.username?.charAt(0).toUpperCase()}
                </div>
              )}

              <h3>{user.username}</h3>
              <p>{user.email}</p>

              {isAdmin && (
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(user._id)}>
                  Supprimer
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UsersList;
