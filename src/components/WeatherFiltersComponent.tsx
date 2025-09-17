'use client';

import { Search, Thermometer, MapPin } from 'lucide-react';
import { useState, useEffect, useRef, useMemo } from 'react';
import type { WeatherFilters } from '@/types/weather';

interface WeatherFiltersProps {
  filters: WeatherFilters;
  onFiltersChange: (filters: WeatherFilters) => void;
  onLocationSearch: (location: string) => void;
  isLoading: boolean;
  isDayTime?: boolean;
}

export default function WeatherFilters({ 
  filters, 
  onFiltersChange, 
  onLocationSearch, 
  isLoading,
  isDayTime = true
}: WeatherFiltersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  // Popular cities for suggestions
  const popularCities = useMemo(() => [
    'London', 'New York', 'Tokyo', 'Paris', 'Sydney', 'Berlin', 'Moscow', 'Dubai',
    'Mumbai', 'Shanghai', 'Los Angeles', 'Chicago', 'Toronto', 'Vancouver', 'Seattle',
    'San Francisco', 'Miami', 'Boston', 'Denver', 'Las Vegas', 'Phoenix', 'Dallas',
    'Houston', 'Atlanta', 'Orlando', 'Nashville', 'Austin', 'Portland', 'San Diego'
  ], []);

  // Filter suggestions based on search query
  useEffect(() => {
    if (searchQuery.length > 0) {
      const filtered = popularCities.filter(city =>
        city.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery, popularCities]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onLocationSearch(searchQuery.trim());
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (city: string) => {
    setSearchQuery(city);
    onLocationSearch(city);
    setShowSuggestions(false);
  };

  // const toggleUnit = () => {
  //   onFiltersChange({
  //     ...filters,
  //     unit: filters.unit === 'celsius' ? 'fahrenheit' : 'celsius'
  //   });
  // };

  return (
    <div className={`backdrop-blur-sm rounded-2xl p-6 shadow-xl mb-6 transition-colors duration-1000 ${
      isDayTime 
        ? 'bg-white/80 border border-slate-200' 
        : 'bg-slate-800/80'
    }`}>
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex-1 max-w-md" ref={searchRef}>
          <form onSubmit={handleSearch} className="relative">
            <div className="relative">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors duration-1000 ${
                isDayTime ? 'text-slate-500' : 'text-slate-400'
              }`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSuggestions(searchQuery.length > 0)}
                placeholder="Search location..."
                className={`w-full pl-10 pr-4 py-3 rounded-lg border focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${
                  isDayTime
                    ? 'bg-slate-100 text-slate-800 border-slate-300 placeholder-slate-500'
                    : 'bg-slate-700 text-white border-slate-600 placeholder-slate-400'
                }`}
                disabled={isLoading}
              />
              
              {/* Suggestions Dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div className={`absolute top-full left-0 right-0 mt-1 rounded-lg shadow-lg border z-50 transition-colors duration-1000 ${
                  isDayTime 
                    ? 'bg-white border-slate-200' 
                    : 'bg-slate-800 border-slate-600'
                }`}>
                  {suggestions.map((city, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(city)}
                      className={`w-full text-left px-4 py-3 hover:bg-opacity-50 transition-colors duration-200 ${
                        isDayTime 
                          ? 'hover:bg-slate-100 text-slate-700' 
                          : 'hover:bg-slate-700 text-slate-300'
                      } ${index === 0 ? 'rounded-t-lg' : ''} ${
                        index === suggestions.length - 1 ? 'rounded-b-lg' : 'border-b border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-blue-400" />
                        <span className="text-sm">{city}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </form>
        </div>

        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-2 transition-colors duration-1000 ${
            isDayTime ? 'text-slate-600' : 'text-slate-300'
          }`}>
            <Thermometer className="w-4 h-4" />
            <span className="text-sm font-medium">Temperature</span>
          </div>
          
          <div className={`flex rounded-lg p-1 transition-colors duration-1000 ${
            isDayTime ? 'bg-slate-200' : 'bg-slate-700'
          }`}>
            <button
              onClick={() => onFiltersChange({ ...filters, unit: 'celsius' })}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                filters.unit === 'celsius'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : isDayTime
                    ? 'text-slate-600 hover:text-slate-800'
                    : 'text-slate-300 hover:text-white'
              }`}
              disabled={isLoading}
            >
              °C
            </button>
            <button
              onClick={() => onFiltersChange({ ...filters, unit: 'fahrenheit' })}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                filters.unit === 'fahrenheit'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : isDayTime
                    ? 'text-slate-600 hover:text-slate-800'
                    : 'text-slate-300 hover:text-white'
              }`}
              disabled={isLoading}
            >
              °F
            </button>
          </div>
        </div>

        <button
          onClick={() => onLocationSearch('')}
          className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isLoading}
        >
          <MapPin className="w-4 h-4" />
          <span className="text-sm font-medium">Current Location</span>
        </button>
      </div>

      {/* Loading Indicator */}
      {isLoading && (
        <div className="mt-4 flex items-center justify-center">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
          <span className="ml-2 text-slate-300">Loading weather data...</span>
        </div>
      )}
    </div>
  );
}
