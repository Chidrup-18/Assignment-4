import React from 'react'
import MovieCard from './MovieCard'
import './MovieGrid.css'

function MovieGrid({ movies, onAddFavorite, favorites }) {
  if (!movies || movies.length === 0) {
    return <div className="no-movies">No movies found. Try searching for something!</div>
  }

  const isFavorite = (movieId) => favorites.some(fav => fav.id === movieId)

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onAddFavorite={onAddFavorite}
          isFavorite={isFavorite(movie.id)}
        />
      ))}
    </div>
  )
}

export default MovieGrid
