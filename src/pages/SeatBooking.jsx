import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCinema } from '../context/CinemaContext';
import { seatTypes, movies, halls } from '../data/mockData';
import Seat from '../components/Seat';
import './SeatBooking.css';

const SeatBooking = () => {
  const { selectedMovie, selectedSession, addTicket, lang, t } = useCinema();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const navigate = useNavigate();

  // Generate Hall Layout
  const rows = 8;
  const cols = 12;

  // Mock occupied seats
  const occupiedSeats = useMemo(() => ['A3', 'A4', 'C7', 'C8', 'F1', 'F2', 'H5', 'H6'], []);

  const currentHall = useMemo(() => {
    return selectedSession ? halls.find(h => h.id === selectedSession.hallId) : null;
  }, [selectedSession]);

  const getSeatType = (rowIndex) => {
    if (currentHall?.type === 'VIP') return 'VIP';
    if (rowIndex < 2) return 'CHILDREN';
    if (rowIndex < 6) return 'STANDARD';
    return 'VIP';
  };

  const handleSeatClick = (seatId, price, type) => {
    if (selectedSeats.find(s => s.id === seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s.id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, { id: seatId, price, type }]);
    }
  };

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  const handleBooking = () => {
    if (selectedSeats.length === 0) {
      alert('Сураныч, жок дегенде бир орун тандаңыз!');
      return;
    }

    if (!selectedMovie || !selectedSession) {
      alert('Фильм же сеанс тандалган жок!');
      return;
    }

    selectedSeats.forEach(seat => {
      addTicket({
        id: Math.random().toString(36).substr(2, 9),
        movieTitle: selectedMovie.title[lang],
        sessionTime: `${selectedSession.date} ${selectedSession.time}`,
        seatNumber: seat.id,
        seatType: seat.type,
        price: seat.price,
        createdAt: Date.now()
      });
    });

    alert('Брондоо ийгиликтүү аяктады!');
    setSelectedSeats([]);
    navigate('/my-tickets');
  };

  return (
    <div className="booking-page container fade-in">
      <div className="booking-layout">
        {/* Cinema Hall */}
        <div className="hall-section glass-effect">
          <div className="screen">SCREEN</div>
          
          <div className="seats-grid-wrapper">
            <div className="seats-grid">
              {Array.from({ length: rows }).map((_, rIndex) => (
                <div key={rIndex} className="seat-row">
                  <span className="row-label">{String.fromCharCode(65 + rIndex)}</span>
                  {Array.from({ length: cols }).map((_, cIndex) => {
                    const seatId = `${String.fromCharCode(65 + rIndex)}${cIndex + 1}`;
                    const type = getSeatType(rIndex);
                    const isOccupied = occupiedSeats.includes(seatId);
                    const isSelected = selectedSeats.find(s => s.id === seatId);

                    return (
                      <Seat 
                        key={seatId}
                        id={seatId}
                        type={type}
                        status={isOccupied ? 'occupied' : (isSelected ? 'selected' : 'available')}
                        onClick={() => handleSeatClick(seatId, seatTypes[type].price, type)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="legend">
            {Object.entries(seatTypes).map(([key, value]) => (
              <div key={key} className="legend-item">
                <div className="legend-color" style={{ backgroundColor: value.color }}></div>
                <span>{value.label[lang]} {value.price ? `- ${value.price} сом` : ''}</span>
              </div>
            ))}
            <div className="legend-item">
              <div className="legend-color selected"></div>
              <span>{lang === 'ky' ? 'Тандалган' : 'Выбрано'}</span>
            </div>
          </div>
        </div>

        {/* Booking Info */}
        <div className="info-section glass-effect">
          <div className="info-header">
            <h2>{t('booking')}</h2>
            {selectedMovie && (
              <div className="movie-summary">
                <img src={selectedMovie.poster} alt="" />
                <div>
                  <h3>{selectedMovie.title[lang]}</h3>
                  <p>{selectedSession?.date} | {selectedSession?.time}</p>
                </div>
              </div>
            )}
          </div>

          <div className="selected-details">
            <p>{lang === 'ky' ? 'Тандалган орундар' : 'Выбранные места'}: <span>{selectedSeats.map(s => s.id).join(', ') || 'Жок'}</span></p>
            <p className="total-price">{t('totalPrice')}: {totalPrice} сом</p>
          </div>

          <button className="confirm-btn" onClick={handleBooking}>
            {t('book')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeatBooking;
