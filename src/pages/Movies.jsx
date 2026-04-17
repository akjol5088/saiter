
import React from 'react';
import { movies } from '../data/mockData';
import MovieCard from '../components/MovieCard';
import { useCinema } from '../context/CinemaContext';

const Movies = () => {
  const { t } = useCinema();
  return (
    <div className="movies-page container fade-in" style={{ padding: '2rem 0' }}>
      <h1 className="text-gradient" style={{ marginBottom: '2rem', fontSize: '2.5rem' }}>{t('movies')}</h1>
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Movies;
