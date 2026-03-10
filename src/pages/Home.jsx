import React, { useState, useEffect } from 'react';
import { MovieGrid } from '../components/MovieGrid';
import { SearchBar } from '../components/SearchBar';
import { fetchTrendingMovies } from '../services/tmdb';
import { TrendingUp } from 'lucide-react';

export function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [timeWindow, setTimeWindow] = useState('week');

  const loadMovies = async (pageNum = 1, reset = false) => {
    try {
      setLoading(true);
      const data = await fetchTrendingMovies(timeWindow, pageNum);
      
      if (reset) {
        setMovies(data.results);
      } else {
        setMovies((prev) => [...prev, ...data.results]);
      }
      
      setHasMore(pageNum < data.total_pages);
    } catch (error) {
      console.error('Failed to load movies:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovies(1, true);
  }, [timeWindow]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadMovies(nextPage);
  };

  return (
    <div className="min-h-screen">
      <div className="relative bg-gradient-to-b from-primary to-dark py-20 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white animate-slide-up">
            Discover Your Next <span className="gradient-text">Favorite Movie</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '100ms' }}>
            Search through millions of movies, explore trending titles, and build your personal watchlist.
          </p>
          <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
            <SearchBar large />
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <TrendingUp className="h-8 w-8 text-secondary" />
            <h2 className="text-3xl font-bold text-white">Trending Movies</h2>
          </div>
          
          <div className="flex bg-white/5 rounded-lg p-1">
            <button
              onClick={() => setTimeWindow('day')}
              className={`px-4 py-2 rounded-md transition-all ${
                timeWindow === 'day' ? 'bg-secondary text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setTimeWindow('week')}
              className={`px-4 py-2 rounded-md transition-all ${
                timeWindow === 'week' ? 'bg-secondary text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              This Week
            </button>
          </div>
        </div>

        <MovieGrid
           movies={movies || []}  
           hasMore={hasMore}
           onLoadMore={handleLoadMore}
        />
      </div>
    </div>
  );
}