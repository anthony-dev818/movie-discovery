import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, Calendar } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { getImageUrl } from '../services/tmdb';

export function MovieCard({ movie }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(movie);
  };

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card group block">
      {/* Poster Image */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-2 right-2 p-2 rounded-full bg-black/50 backdrop-blur-sm 
                     hover:bg-secondary transition-all duration-200 transform hover:scale-110"
        >
          <Heart
            className={`h-5 w-5 ${isFavorite(movie.id) ? 'fill-red-500 text-red-500' : 'text-white'}`}
          />
        </button>

        {/* Rating Badge */}
        <div className="absolute top-2 left-2 flex items-center space-x-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg">
          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
          <span className="text-white text-sm font-semibold">
            {movie.vote_average?.toFixed(1) || 'N/A'}
          </span>
        </div>

        {/* Hover Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-white text-sm line-clamp-2">{movie.overview}</p>
        </div>
      </div>

      {/* Movie Info */}
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg truncate group-hover:text-secondary transition-colors">
          {movie.title}
        </h3>
        <div className="flex items-center text-gray-400 text-sm mt-2 space-x-3">
          <span className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
          </span>
        </div>
      </div>
    </Link>
  );
}