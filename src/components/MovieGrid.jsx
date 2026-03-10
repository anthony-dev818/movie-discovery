import React from 'react';
import { MovieCard } from './MovieCard';
import { Loader } from './Loader';

export function MovieGrid({ movies = [], loading, hasMore, onLoadMore }) {
  // Add default empty array and safety check
  if (!movies) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Loader size="large" />
      </div>
    );
  }

  if (loading && movies.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Loader size="large" />
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-xl">No movies found</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie, index) => (
          <div
            key={`${movie.id}-${index}`}
            className="animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center pt-8">
          <button
            onClick={onLoadMore}
            disabled={loading}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed min-w-[200px]"
          >
            {loading ? <Loader size="small" /> : 'Load More'}
          </button>
        </div>
      )}
    </div>
  );
}