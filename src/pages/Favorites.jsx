import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { MovieCard } from '../components/MovieCard';
import { Heart, Film } from 'lucide-react';

export function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center space-x-3 mb-8">
        <Heart className="h-8 w-8 text-red-500" />
        <h1 className="text-3xl font-bold text-white">My Favorites</h1>
        <span className="bg-secondary text-white text-sm px-3 py-1 rounded-full">
          {favorites.length}
        </span>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <Film className="h-20 w-20 text-gray-600 mx-auto mb-6" />
          <h2 className="text-2xl font-semibold text-white mb-2">No favorites yet</h2>
          <p className="text-gray-400 mb-8">Start exploring and add movies to your favorites!</p>
          <Link
            to="/"
            className="btn-primary inline-block"
          >
            Discover Movies
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}