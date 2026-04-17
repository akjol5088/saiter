
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, CheckCircle } from 'lucide-react';
import { useCinema } from '../context/CinemaContext';
import './Contact.css';

const Contact = () => {
  const { t } = useCinema();
  const [submitted, setSubmitted] = useState(false);
  const phone = "+996778068680";
  const message = "Саламатсызбы! Кинотеатр боюнча суроом бар эле.";

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="contact-page container fade-in">
      <h1>{t('contact')}</h1>
      
      <div className="contact-grid">
        <div className="contact-info">
          <div className="info-card glass-effect">
            <div className="icon-box"><MapPin /></div>
            <div>
              <h3>{t('oshCity')}</h3>
              <p>{t('address')}</p>
            </div>
          </div>
          <div className="info-card glass-effect">
            <div className="icon-box"><Phone /></div>
            <div>
              <h3>{t('phone')}</h3>
              <p>+996 (778) 06-86-80</p>
            </div>
          </div>
          
          <a 
            href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="whatsapp-card glass-effect"
          >
            <div className="icon-box whatsapp"><MessageCircle /></div>
            <div>
              <h3>WhatsApp</h3>
              <p>{t('whatsapp')}</p>
            </div>
          </a>
        </div>

        <div className="form-container">
          {!submitted ? (
            <form className="contact-form glass-effect" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>{t('nameLabel')}</label>
                <input type="text" placeholder="..." required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="example@mail.com" required />
              </div>
              <div className="form-group">
                <label>{t('msgLabel')}</label>
                <textarea placeholder="..." rows="5" required></textarea>
              </div>
              <button type="submit" className="send-btn">
                <Send size={18} />
                {t('sendBtn')}
              </button>
            </form>
          ) : (
            <div className="success-box glass-effect fade-in">
              <CheckCircle size={60} color="var(--accent-green)" />
              <h2>{t('successMsg')}</h2>
              <p>Жакында сиз менен байланышабыз.</p>
              <button className="back-form-btn" onClick={() => setSubmitted(false)}>
                Кайра жазуу
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
