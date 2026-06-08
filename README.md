# 🎬 Movie Search App

A modern, fully functional React Single Page Application for searching and discovering movies using the TMDB API.

## Features

- **React Hooks**: Uses `useState` and `useEffect` for state management and side effects
- **React Router**: BrowserRouter for client-side navigation between pages
- **Dynamic Rendering**: Real-time movie display based on search queries
- **Favorites System**: Add/remove movies from your favorites (persisted in localStorage)
- **Responsive Design**: Mobile-friendly UI that works on all screen sizes
- **Component-Based Architecture**: Modular components for better maintainability

## Technology Stack

- **Frontend Framework**: React 18
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Styling**: CSS3 with minimal but attractive design
- **API**: The Movie Database (TMDB) API

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx       # Navigation bar with search
│   ├── Navigation.css
│   ├── MovieCard.jsx        # Individual movie card component
│   ├── MovieCard.css
│   ├── MovieGrid.jsx        # Grid layout for movies
│   └── MovieGrid.css
├── pages/
│   ├── Home.jsx             # Homepage with popular movies
│   ├── SearchResults.jsx    # Search results page
│   ├── Favorites.jsx        # Favorites page
│   └── Pages.css
├── App.jsx                  # Main app component with routing
├── App.css
├── main.jsx                 # Entry point
└── index.css               # Global styles
```

## Installation

1. Get your free TMDB API key:
   - Visit https://www.themoviedb.org/settings/api
   - Create a free account (if you don't have one)
   - Generate an API key
   - Copy your API key

2. Create a `.env.local` file in the project root:
```bash
VITE_API_KEY=your_api_key_here
```
Replace `your_api_key_here` with your actual TMDB API key.

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:3000`

## Usage

### Search for Movies
- Use the search bar in the navigation to search for any movie
- Results are displayed in a responsive grid layout

### Add to Favorites
- Click the star icon on any movie card to add/remove from favorites
- Favorites are saved in browser's localStorage
- View all favorites by clicking the "⭐ Favorites" link

### Browse Trending
- The homepage displays currently trending movies
- Scroll through and discover new films

## Key Features Explained

### React Hooks
- **useState**: Manages search input, movies, loading states, and favorites
- **useEffect**: Fetches data from TMDB API when component mounts or query changes

### Component-Based Architecture
- **Navigation**: Handles search and navigation
- **MovieCard**: Displays individual movie information with hover effects
- **MovieGrid**: Responsive grid layout for multiple movies
- **Pages**: Home, SearchResults, and Favorites pages

### State Management
- Favorites are persisted using localStorage
- Loading states provide user feedback
- Error handling for API failures

### Responsive Design
- Grid layout adapts to different screen sizes
- Mobile-friendly navigation
- Touch-friendly interactive elements

## API Reference

Uses The Movie Database (TMDB) API v3 endpoints:
- `/movie/popular` - Get popular movies
- `/search/movie` - Search for movies by query

## Notes

- The API key is included for demonstration purposes
- For production use, store the API key in environment variables
- Ensure you have internet connection for API calls
- Movie posters are sourced from TMDB's image service

## Future Enhancements

- Add pagination for search results
- Movie detail page with cast and reviews
- User authentication for cloud-synced favorites
- Filter by genre, year, or rating
- Dark mode toggle

---

**Assignment 4 - Movie Search App** | React + CSS + API Integration
