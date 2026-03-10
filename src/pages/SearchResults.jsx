import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MovieGrid } from '../components/MovieGrid';
import { searchMovies } from '../services/tmdb';
import { Search } from 'lucide-react';

export function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalResults, setTotalResults] = useState(0);

  const loadSearchResults = async (pageNum = 1, reset = false) => {
    if (!query) return;
    
    try {
      setLoading(true);
      const data = await searchMovies(query, pageNum);
      
      if (reset) {
        setMovies(data.results);
        setTotalResults(data.total_results);
      } else {
        setMovies((prev) => [...prev, ...data.results]);
      }
      
      setHasMore(pageNum < data.total_pages);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    loadSearchResults(1, true);
  }, [query]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadSearchResults(nextPage);
  };

  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <Search className="h-8 w-8 text-secondary" />
          <h1 className="text-3xl font-bold text-white">Search Results</h1>
        </div>
        <p className="text-gray-400">
          {totalResults > 0 ? (
            <>Found <span className="text-secondary font-semibold">{totalResults}</span> results for "{query}"</>
          ) : (
            <>Searching for "{query}"...</>
          )}
        </p>
      </div>

      <MovieGrid
        movies={movies}
        loading={loading}
        hasMore={hasMore}
        onLoadMore={handleLoadMore}
      />
    </div>
  );
}