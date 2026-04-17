
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCinema } from '../context/CinemaContext';
import { sessions, movies, halls } from '../data/mockData';
import { Calendar, Clock, MapPin, Unlock, CheckCircle, XCircle } from 'lucide-react';
import './Sessions.css';

const Sessions = () => {
  const { selectedMovie, setSelectedMovie, setSelectedSession, lang, t } = useCinema();
  const navigate = useNavigate();

  const filteredSessions = selectedMovie 
    ? sessions.filter(s => s.movieId === selectedMovie.id)
    : sessions;

  const handleSelect = (session) => {
    setSelectedSession(session);
    const movie = movies.find(m => m.id === session.movieId);
    setSelectedMovie(movie);
    navigate('/booking');
  };

  return (
    <div className="sessions-page container fade-in">
      <header className="sessions-header">
        <h1>{t('sessions')}</h1>
        {selectedMovie && <p>{t('movies')}: <span className="highlight">{selectedMovie.title[lang]}</span></p>}
      </header>

      <div className="sessions-list">
        {filteredSessions.length > 0 ? (
          filteredSessions.map(session => {
            const movie = movies.find(m => m.id === session.movieId);
            const hall = halls.find(h => h.id === session.hallId);
            return (
              <div key={session.id} className={`session-item glass-effect ${!session.isAvailable ? 'unavailable' : ''}`}>
                <div className="movie-mini-info">
                  <img src={movie?.poster} alt={movie?.title[lang]} />
                  <div>
                    <h3>{movie?.title[lang]}</h3>
                    <p>{movie?.genre[lang]}</p>
                    <div className="session-badges">
                      <span className={`hall-badge ${hall?.type.toLowerCase()}`}>{hall?.name[lang]}</span>
                      {session.isAvailable ? (
                        <span className="avail-badge success"><CheckCircle size={12}/> {t('availableNow')}</span>
                      ) : (
                        <span className="avail-badge danger"><XCircle size={12}/> Бош эмес / Занято</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="session-details">
                  <div className="detail">
                    <Calendar size={18} />
                    <span>{session.date}</span>
                  </div>
                  <div className="detail">
                    <Clock size={18} />
                    <span>{session.time}</span>
                  </div>
                  <div className="detail free-time" title="Орундар бошоо убактысы">
                    <Unlock size={18} color="var(--accent-green)" />
                    <span>{session.freeTime} бошойт</span>
                  </div>
                </div>
                <button 
                  className="book-btn" 
                  onClick={() => handleSelect(session)}
                  disabled={!session.isAvailable}
                >
                  {t('selectSeat')}
                </button>
              </div>
            );
          })
        ) : (
          <div className="no-sessions glass-effect">
            <p>Тилекке каршы, бул фильмге сеанстар азырынча жок.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sessions;
