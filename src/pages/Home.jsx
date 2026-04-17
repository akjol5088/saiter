
import React from 'react';
import { Link } from 'react-router-dom';
import { movies, sessions } from '../data/mockData';
import { useCinema } from '../context/CinemaContext';
import MovieCard from '../components/MovieCard';
import './Home.css';

const Home = () => {
  const { lang, t } = useCinema();
  const featuredMovie = movies[0];
  const availableMovies = movies.filter(m => 
    sessions.some(s => s.movieId === m.id && s.isAvailable)
  );

  return (
    <div className="home-page fade-in">
      {/* Hero Banner */}
      <section className="hero" style={{ backgroundImage: `linear-gradient(to right, rgba(2, 6, 23, 0.95), rgba(2, 6, 23, 0.4)), url(${featuredMovie.poster})` }}>
        <div className="container hero-content">
          <span className="badge">🔥 БҮГҮН / СЕГОДНЯ</span>
          <h1 className="text-gradient">{featuredMovie.title[lang]}</h1>
          <p>{featuredMovie.description[lang]}</p>
          <div className="hero-actions">
            <Link to="/movies" className="btn-primary">{t('book')}</Link>
            <Link to="/contact" className="btn-secondary">{t('contact')}</Link>
          </div>
        </div>
      </section>

      {/* Available Now */}
      <section className="popular container">
        <div className="section-header">
          <h2 className="text-gradient">{t('availableNow')}</h2>
          <Link to="/movies" className="view-all">{lang === 'ky' ? 'Баарын көрүү' : 'Смотреть все'}</Link>
        </div>
        <div className="movies-grid">
          {availableMovies.slice(0, 4).map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about container">
        <div className="glass-effect about-card">
          <h2 className="text-gradient">CINEMABOX — {t('oshCity')}</h2>
          <p>
            {lang === 'ky' 
              ? 'Ош шаарындагы эң заманбап жана жайлуу кинотеатрга кош келиңиздер! Бизде эң акыркы кыргыз жана дүйнөлүк премьералар сизди күтөт.'
              : 'Добро пожаловать в самый современный и уютный кинотеатр города Ош! Вас ждут последние кыргызские и мировые премьеры.'}
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
