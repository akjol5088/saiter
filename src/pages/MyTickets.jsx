
import React, { useRef } from 'react';
import { useCinema } from '../context/CinemaContext';
import { movies } from '../data/mockData';
import { Calendar, Armchair, Trash2, Download, Clock } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import './MyTickets.css';

const MyTickets = () => {
  const { tickets, deleteTicket, t, lang } = useCinema();

  const handleDelete = (id) => {
    if (window.confirm('Билетти өчүрүүнү каалайсызбы? / Вы точно хотите удалить билет?')) {
      deleteTicket(id);
    }
  };

  const downloadPDF = async (ticket) => {
    const element = document.getElementById(`ticket-${ticket.id}`);
    if (!element) return;

    // Use CORS to ensure the YouTube thumbnail image is captured properly
    const canvas = await html2canvas(element, { scale: 3, backgroundColor: '#ffffff', useCORS: true });
    const imgData = canvas.toDataURL('image/jpeg', 1.0);
    
    // Create PDF (Auto calculated based on element aspect ratio to keep it receipt-sized)
    const pdf = new jsPDF({
      orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
      unit: 'px',
      format: [canvas.width / 3, canvas.height / 3]
    });

    pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width / 3, canvas.height / 3);
    pdf.save(`ticket-${ticket.movieTitle}.pdf`);
  };

  const getMoviePoster = (title) => {
    const matchedMovie = movies.find(m => m.title.ky === title || m.title.ru === title);
    return matchedMovie ? matchedMovie.poster : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=1000';
  };

  const formatOrderTime = (timestamp) => {
    if (!timestamp) return 'Белгисиз / Неизвестно';
    const d = new Date(timestamp);
    return `${d.toLocaleDateString('ru-RU')} - ${d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute:'2-digit' })}`;
  };

  return (
    <div className="tickets-page container fade-in">
      <h1>{t('tickets')}</h1>
      
      <div className="tickets-list">
        {tickets.length > 0 ? (
          tickets.map(ticket => (
            <div key={ticket.id} className="ticket-wrapper">
              <div id={`ticket-${ticket.id}`} className="ticket-card pdf-ticket">
                
                <div className="ticket-poster-side">
                  <img src={getMoviePoster(ticket.movieTitle)} alt={ticket.movieTitle} crossOrigin="anonymous" />
                </div>
                
                <div className="ticket-main-side">
                  <div className="ticket-header">
                    <h3>{ticket.movieTitle}</h3>
                    <div className="ticket-brand">Cinema Osh</div>
                  </div>
                  
                  <div className="ticket-meta-grid">
                    <div className="meta-item">
                      <Calendar size={18} />
                      <div>
                        <small>Сеанс / Сеанс</small>
                        <span>{ticket.sessionTime}</span>
                      </div>
                    </div>
                    <div className="meta-item">
                      <Armchair size={18} />
                      <div>
                        <small>Орун / Место</small>
                        <span>{ticket.seatNumber} ({ticket.seatType})</span>
                      </div>
                    </div>
                    <div className="meta-item full-width">
                      <Clock size={18} />
                      <div>
                        <small>Заказ болгон убакыт / Время заказа</small>
                        <span>{formatOrderTime(ticket.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ticket-stub-side">
                  <div className="ticket-price">
                    <small>Баасы / Цена</small>
                    <span>{ticket.price} сом</span>
                  </div>
                  <div className="barcode">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/e/e9/UPC-A-036000291452.svg" alt="barcode" crossOrigin="anonymous"/>
                  </div>
                </div>
              </div>
              
              <div className="ticket-controls">
                <button 
                  className="download-btn" 
                  onClick={() => downloadPDF(ticket)}
                  title="PDF жүктөп алуу"
                >
                  <Download size={20} /> PDF жүкөө
                </button>
                <button 
                  className="delete-btn" 
                  onClick={() => handleDelete(ticket.id)}
                  title={t('delete')}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-tickets glass-effect">
            <p>{t('noTickets')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTickets;
