import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCinema } from '../context/CinemaContext';
import { Star, Clock, Play } from 'lucide-react';
import TrailerModal from './TrailerModal';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const { setSelectedMovie, lang, t } = useCinema();
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const handleSelect = () => {
    setSelectedMovie(movie);
    navigate('/sessions');
  };

  return (
    <div className="movie-card glass-effect fade-in">
      <div className="movie-poster">
        <img src={movie.poster} alt={movie.title[lang]} />
        <div className="movie-rating">
          <Star size={14} fill="var(--accent-gold)" color="var(--accent-gold)" />
          <span>{movie.rating}</span>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title[lang]}</h3>
        <p className="genre">{movie.genre[lang]}</p>
        <div className="duration">
          <Clock size={14} />
          <span>{movie.duration}</span>
        </div>
        <div className="card-actions">
          <button className="select-btn" onClick={handleSelect}>
            {t('selectSession')}
          </button>
          <button className="trailer-btn" onClick={() => setIsTrailerOpen(true)}>
            <Play size={14} fill="white" />
          </button>
        </div>
      </div>
      <TrailerModal 
        isOpen={isTrailerOpen} 
        onClose={() => setIsTrailerOpen(false)} 
        trailerUrl={movie.trailerUrl || "https://www.youtube.com/embed/dQw4w9WgXcQ"}
        title={movie.title[lang]}
      />
    </div>
  );
};

export default MovieCard;
