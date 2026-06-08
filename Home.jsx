import React, { useState, useEffect } from 'react'
import MovieGrid from '../components/MovieGrid'
import { mockMovies } from '../data/mockMovies'
import './Pages.css'

function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favoriteMovies')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    // Simulate loading delay for better UX
    setTimeout(() => {
      setMovies(mockMovies)
      setLoading(false)
    }, 500)
  }, [])

  useEffect(() => {
    localStorage.setItem('favoriteMovies', JSON.stringify(favorites))
  }, [favorites])

  const handleAddFavorite = (movie) => {
    setFavorites((prevFavorites) => {
      const isFavorited = prevFavorites.some(fav => fav.id === movie.id)
      if (isFavorited) {
        return prevFavorites.filter(fav => fav.id !== movie.id)
      } else {
        return [...prevFavorites, movie]
      }
    })
  }

  const shuffleMovies = () => {
    setMovies((prevMovies) => [...prevMovies].sort(() => Math.random() - 0.5))
  }

  const featuredMovie = movies[0]

  return (
    <main className="page-container">
      <div className="page-content">
        <div className="hero-panel">
          <div className="hero-copy">
            <span className="eyebrow">Featured Collection</span>
            <h1 className="page-title">🎬 Top Rated Movies</h1>
            <p className="page-subtitle">
              Discover iconic stories, unforgettable performances, and the films that define modern cinema.
            </p>
            <div className="hero-actions">
              <div className="hero-stat">
                <span>{mockMovies.length}</span>
                <small>Curated Classics</small>
              </div>
              <div className="hero-stat">
                <span>9.0+</span>
                <small>Average Rating</small>
              </div>
              <div className="hero-stat">
                <span>Anytime</span>
                <small>Instant Inspiration</small>
              </div>
            </div>
            <button type="button" className="hero-button" onClick={shuffleMovies}>
              Shuffle Movies
            </button>
          </div>

          {featuredMovie && (
            <div className="hero-card">
              <div className="hero-card-badge">Top Pick</div>
              <div className="hero-card-title">{featuredMovie.title}</div>
              <p>{featuredMovie.overview}</p>
              <div className="hero-card-meta">
                <span>{new Date(featuredMovie.release_date).getFullYear()}</span>
                <span>{featuredMovie.vote_average.toFixed(1)} / 10 rating</span>
              </div>
            </div>
          )}
        </div>

        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading movies...</p>
          </div>
        ) : (
          <MovieGrid
            movies={movies}
            onAddFavorite={handleAddFavorite}
            favorites={favorites}
          />
        )}
      </div>
    </main>
  )
}

export default Home
