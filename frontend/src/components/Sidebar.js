import React from "react";
import { Link, useNavigate } from "react-router-dom"; //j'ai utilisé useNavigate et Link pour la navigation
import { FiLogOut, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useState } from "react";
import ConfirmModal from "../pages/ConfirmModal";
import "../assets/css/Sidebar.css";
import "../assets/css/ConfirmModal.css"; 

const Sidebar = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate(); // j'ai ajouté useNavigate pour pouvoir rediriger après la déconnexion
  const isLoggedIn = !!localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user?.email === "admin@gmail.com";
  const [showConfirm, setShowConfirm] = useState(false);

  const handleLogoutClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login"); //j'ai utilisé navigate pour rediriger après la déconnexion
  };

  const handleCancelLogout = () => {
    setShowConfirm(false);
  };

  return (
    <div className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
      {/* Toggle button */}
      <button className="toggle-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FiChevronLeft /> : <FiChevronRight />}
      </button>

      {/* Contenu de la sidebar */}
      <div className="sidebar-logo">
        <Link to="/">{isOpen ? "🏠 Mon CRM" : "🏠"}</Link>
      </div>

      <div className="sidebar-links">
        {!isLoggedIn ? (
          <>
            <Link to="/register">{isOpen ? "S'inscrire" : "📝"}</Link>
            <Link to="/login">{isOpen ? "Se connecter" : "🔑"}</Link>
          </>
        ) : (
          <>
            {user?.username && isOpen && (
              <div className="sidebar-user">👤 {user.username}</div>
            )}
            <Link to="/profile">{isOpen ? "Profil" : "👤"}</Link>
            {isAdmin && (
              <>
                <Link to="/users-list">{isOpen ? "Utilisateurs" : "👥"}</Link>
                <Link to="/produits/ajouter">
                  {isOpen ? "Ajouter Produit" : "➕"}
                </Link>
              </>
            )}
            <Link to="/produits">{isOpen ? "Liste Produits" : "📦"}</Link>
            {isAdmin && (
              <>
                <Link to="/leads">{isOpen ? "Leads" : "📊"}</Link>
                <Link to="/leads/add">{isOpen ? "Ajouter Lead" : "➕"}</Link>
                <Link to="/leads/statistiques">
                  {isOpen ? "Statistiques" : "📈"}
                </Link>
                <Link to="/reclamations/toutes">
                  {isOpen ? "Réclamations" : "📋"}
                </Link>
              </>
            )}
            {!isAdmin && (
              <Link to="/reclamations">
                {isOpen ? "Mes Réclamations" : "📋"}
              </Link>
            )}
            <button
              onClick={handleLogoutClick}
              className="logout-icon-btn"
              title="Déconnexion"
            >
              <FiLogOut size={20} />
              {isOpen && " Déconnexion"}
            </button>
          </>
        )}
      </div>
      <ConfirmModal
        isOpen={showConfirm}
        message="Voulez-vous vraiment vous déconnecter ?"
        onConfirm={handleConfirmLogout}
        onCancel={handleCancelLogout}
      />
    </div>
  );
};

export default Sidebar;
