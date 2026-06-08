import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import MovieGrid from '../components/MovieGrid'
import { mockMovies } from '../data/mockMovies'
import './Pages.css'

function SearchResults() {
  const { query } = useParams()
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favoriteMovies')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    // Search through mock movies
    setTimeout(() => {
      const filtered = mockMovies.filter(movie =>
        movie.title.toLowerCase().includes(query.toLowerCase())
      )
      setMovies(filtered)
      setLoading(false)
    }, 500)
  }, [query])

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

  return (
    <main className="page-container">
      <div className="page-content">
        <h1 className="page-title">Search Results</h1>
        <p className="page-subtitle">Results for "{decodeURIComponent(query)}"</p>

        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Searching movies...</p>
          </div>
        ) : (
          <>
            <p className="result-count">
              {movies.length} {movies.length === 1 ? 'movie' : 'movies'} found
            </p>
            <MovieGrid
              movies={movies}
              onAddFavorite={handleAddFavorite}
              favorites={favorites}
            />
          </>
        )}
      </div>
    </main>
  )
}

export default SearchResults
