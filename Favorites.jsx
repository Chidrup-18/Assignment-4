import React, { useState, useEffect } from 'react'
import MovieGrid from '../components/MovieGrid'
import './Pages.css'

function Favorites() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favoriteMovies')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('favoriteMovies', JSON.stringify(favorites))
  }, [favorites])

  const handleRemoveFavorite = (movie) => {
    setFavorites((prevFavorites) =>
      prevFavorites.filter(fav => fav.id !== movie.id)
    )
  }

  return (
    <main className="page-container">
      <div className="page-content">
        <h1 className="page-title">⭐ My Favorite Movies</h1>
        <p className="page-subtitle">Your curated collection of favorite movies</p>

        {favorites.length === 0 ? (
          <div className="empty-favorites">
            <p className="empty-icon">📽️</p>
            <p>You haven't added any favorite movies yet!</p>
            <p className="empty-hint">Search for movies and click the star to add them here.</p>
          </div>
        ) : (
          <>
            <p className="result-count">{favorites.length} favorite movies</p>
            <MovieGrid
              movies={favorites}
              onAddFavorite={handleRemoveFavorite}
              favorites={favorites}
            />
          </>
        )}
      </div>
    </main>
  )
}

export default Favorites
