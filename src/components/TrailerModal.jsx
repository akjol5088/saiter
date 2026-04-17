
import React from 'react';
import { X } from 'lucide-react';
import './TrailerModal.css';

const TrailerModal = ({ isOpen, onClose, trailerUrl, title }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-effect" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h3>{title} — Трейлер</h3>
          <button className="close-btn" onClick={onClose}><X /></button>
        </header>
        <div className="video-container">
          <iframe 
            src={trailerUrl} 
            title={title}
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default TrailerModal;
