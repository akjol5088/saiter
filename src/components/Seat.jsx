
import React from 'react';
import './Seat.css';

const Seat = ({ id, type, status, onClick }) => {
  const getColor = () => {
    if (status === 'selected') return '#ffffff';
    if (status === 'occupied') return '#e74c3c';
    if (type === 'VIP') return '#FFD700';
    if (type === 'CHILDREN') return '#2ecc71';
    return '#3498db';
  };

  return (
    <div 
      className={`seat ${status} ${type.toLowerCase()}`}
      onClick={status !== 'occupied' ? onClick : null}
      style={{ backgroundColor: getColor() }}
      title={`${type} - ${id}`}
    >
      <span className="seat-tooltip">{id}</span>
    </div>
  );
};

export default Seat;
