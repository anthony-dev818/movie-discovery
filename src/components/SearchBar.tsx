import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export function SearchBar({ large = false }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`w-full max-w-3xl mx-auto ${large ? 'scale-110' : ''}`}>
      <div className="relative group">
        <input
          type="text"
          placeholder="Search for movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-gray-400 rounded-full py-4 pl-6 pr-14 
                     border-2 border-transparent focus:border-secondary focus:bg-white/20 focus:outline-none 
                     transition-all duration-300 shadow-2xl"
        />
        <button
          type="submit"
          className="absolute right-2 top-2 bg-secondary hover:bg-opacity-80 text-white p-2.5 rounded-full 
                     transition-all duration-200 transform group-hover:scale-105"
        >
          <Search className={`${large ? 'h-6 w-6' : 'h-5 w-5'}`} />
        </button>
      </div>
    </form>
  );
}