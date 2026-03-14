import React from 'react';
import '../assets/css/ConfirmModal.css'; // Tu peux personnaliser ce fichier CSS

const ConfirmModal = ({ isOpen, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>Confirmation</h3>
        <p>{message}</p>
        <div className="modal-actions">
          <button className="confirm-btn" onClick={onConfirm}>Oui</button>
          <button className="cancel-btn" onClick={onCancel}>Non</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
