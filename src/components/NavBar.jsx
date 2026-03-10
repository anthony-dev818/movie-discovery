import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { Search, Heart, Film, Menu, X } from 'lucide-react';

export function Navbar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { favorites } = useFavorites();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-primary shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Film className="h-8 w-8 text-secondary" />
            <span className="text-xl font-bold text-white">MovieDB</span>
          </Link>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/10 text-white placeholder-gray-300 rounded-full py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <button type="submit" className="absolute right-3 top-2.5 text-gray-300 hover:text-white">
                <Search className="h-5 w-5" />
              </button>
            </div>
          </form>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-white hover:text-secondary transition-colors">
              Home
            </Link>
            <Link to="/favorites" className="flex items-center space-x-1 text-white hover:text-secondary transition-colors">
              <Heart className="h-5 w-5" />
              <span>Favorites</span>
              {favorites.length > 0 && (
                <span className="bg-secondary text-white text-xs rounded-full px-2 py-0.5">
                  {favorites.length}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-primary border-t border-white/10">
          <div className="px-4 pt-4 pb-6 space-y-4">
            <form onSubmit={handleSearch} className="flex">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-white/10 text-white placeholder-gray-300 rounded-l-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <button type="submit" className="bg-secondary px-4 rounded-r-lg">
                <Search className="h-5 w-5 text-white" />
              </button>
            </form>
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="block text-white hover:text-secondary py-2"
            >
              Home
            </Link>
            <Link
              to="/favorites"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center space-x-2 text-white hover:text-secondary py-2"
            >
              <Heart className="h-5 w-5" />
              <span>Favorites ({favorites.length})</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}