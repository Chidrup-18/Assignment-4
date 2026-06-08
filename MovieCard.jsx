import React, { useState } from 'react'
import './MovieCard.css'

function MovieCard({ movie, onAddFavorite, isFavorite }) {
  const [isHovered, setIsHovered] = useState(false)

  const handleFavoriteToggle = () => {
    onAddFavorite(movie)
  }

  return (
    <div
      className="movie-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="movie-poster" style={{ backgroundColor: movie.color }}>
        {movie.poster_path ? (
          <img src={movie.poster_path} alt={movie.title} />
        ) : (
          <div className="no-image">🎬 {movie.title.substring(0, 10)}</div>
        )}
        <div className={`movie-overlay ${isHovered ? 'active' : ''}`}>
          <button
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={handleFavoriteToggle}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? '⭐' : '☆'}
          </button>
          {movie.vote_average && (
            <div className="rating">
              <span className="rating-value">{movie.vote_average.toFixed(1)}</span>
              <span className="rating-max">/10</span>
            </div>
          )}
        </div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-year">
          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
        </p>
        <p className="movie-overview">{movie.overview.substring(0, 100)}...</p>
      </div>
    </div>
  )
}

export default MovieCard
