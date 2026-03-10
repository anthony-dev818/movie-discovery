import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieDetails, getImageUrl } from '../services/tmdb';
import { useFavorites } from '../context/FavoritesContext';
import { Loader } from '../components/Loader';
import { MovieCard } from '../components/MovieCard';
import { 
  Heart, 
  Star, 
  Calendar, 
  Clock, 
  Globe, 
  ArrowLeft,
  PlayCircle 
} from 'lucide-react';

export function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const loadMovie = async () => {
      try {
        setLoading(true);
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (error) {
        console.error('Failed to load movie details:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="large" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white text-xl">Movie not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">

      <div className="relative h-[60vh]">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${getImageUrl(movie.backdrop_path, 'original')})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent" />
        </div>

        <Link
          to="/"
          className="absolute top-4 left-4 z-10 flex items-center space-x-2 text-white hover:text-secondary transition-colors bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back</span>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-32 relative z-10 pb-12">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-1/3 lg:w-1/4 flex-shrink-0">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                src={getImageUrl(movie.poster_path)}
                alt={movie.title}
                className="w-full"
              />
              <button
                onClick={() => toggleFavorite(movie)}
                className="absolute top-4 right-4 p-3 rounded-full bg-black/50 backdrop-blur-sm hover:bg-secondary transition-all duration-200"
              >
                <Heart
                  className={`h-6 w-6 ${isFavorite(movie.id) ? 'fill-red-500 text-red-500' : 'text-white'}`}
                />
              </button>
            </div>
          </div>
          <div className="flex-1 space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-xl text-gray-400 italic">"{movie.tagline}"</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center space-x-1 text-yellow-400">
                <Star className="h-5 w-5 fill-current" />
                <span className="text-lg font-semibold">{movie.vote_average?.toFixed(1)}</span>
                <span className="text-gray-400">/10</span>
              </div>
              <span className="text-gray-600">|</span>
              <div className="flex items-center text-gray-300">
                <Calendar className="h-4 w-4 mr-1" />
                {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
              </div>
              <span className="text-gray-600">|</span>
              <div className="flex items-center text-gray-300">
                <Clock className="h-4 w-4 mr-1" />
                {movie.runtime} min
              </div>
              <span className="text-gray-600">|</span>
              <div className="flex items-center text-gray-300">
                <Globe className="h-4 w-4 mr-1" />
                {movie.original_language?.toUpperCase()}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-sm"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Overview</h3>
              <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
            </div>

            {movie.credits?.cast?.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Top Cast</h3>
                <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
                  {movie.credits.cast.slice(0, 10).map((actor) => (
                    <div key={actor.id} className="flex-shrink-0 w-24 text-center">
                      <img
                        src={getImageUrl(actor.profile_path, 'w200')}
                        alt={actor.name}
                        className="w-24 h-24 rounded-full object-cover mb-2"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/100?text=No+Image';
                        }}
                      />
                      <p className="text-white text-sm font-medium truncate">{actor.name}</p>
                      <p className="text-gray-500 text-xs truncate">{actor.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {movie.similar?.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-6">Similar Movies</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {movie.similar.slice(0, 5).map((similarMovie) => (
                <MovieCard key={similarMovie.id} movie={similarMovie} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}