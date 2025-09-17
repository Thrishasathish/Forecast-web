'use client';

import { useState } from 'react';
import { WeatherFilters, WeatherSource, FavoriteLocation } from '@/types/weather';
import { 
  Filter, 
  Wind, 
  Droplets, 
  Thermometer, 
  AlertTriangle,
  Map,
  History,
  Star,
  Settings
} from 'lucide-react';

interface AdvancedFiltersProps {
  filters: WeatherFilters;
  onFiltersChange: (filters: WeatherFilters) => void;
  availableSources: WeatherSource[];
  onDataSourceChange: (sourceId: string) => void;
  favorites: FavoriteLocation[];
  onToggleFavorite: (location: string) => void;
  isDayTime?: boolean;
}

export default function AdvancedFilters({ 
  filters, 
  onFiltersChange, 
  availableSources,
  onDataSourceChange,
  favorites,
  onToggleFavorite,
  isDayTime = true
}: AdvancedFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const updateFilter = (key: keyof WeatherFilters, value: unknown) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const updateRangeFilter = (category: 'windSpeed' | 'humidity' | 'pressure' | 'temperature', field: 'min' | 'max', value: number) => {
    onFiltersChange({
      ...filters,
      [category]: {
        ...filters[category],
        [field]: value
      }
    });
  };

  const toggleRangeFilter = (category: 'windSpeed' | 'humidity' | 'pressure' | 'temperature') => {
    onFiltersChange({
      ...filters,
      [category]: {
        ...filters[category],
        enabled: !filters[category].enabled
      }
    });
  };

  return (
    <div className={`backdrop-blur-sm rounded-2xl p-6 shadow-xl mb-6 transition-colors duration-1000 ${
      isDayTime 
        ? 'bg-white/80 border border-slate-200' 
        : 'bg-slate-800/80'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5 text-blue-400" />
          <h3 className={`text-xl font-bold transition-colors duration-1000 ${
            isDayTime ? 'text-slate-800' : 'text-white'
          }`}>Advanced Filters</h3>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`p-2 rounded-lg transition-colors ${
            isDayTime 
              ? 'bg-slate-200 hover:bg-slate-300' 
              : 'bg-slate-700 hover:bg-slate-600'
          }`}
        >
          <Settings className={`w-4 h-4 transition-all duration-1000 ${
            isDayTime ? 'text-slate-600' : 'text-slate-300'
          } ${isExpanded ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <div className="mb-6">
        <label className={`block text-sm font-medium mb-3 transition-colors duration-1000 ${
          isDayTime ? 'text-slate-600' : 'text-slate-300'
        }`}>Weather Data Source</label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {availableSources.map((source) => (
            <button
              key={source.id}
              onClick={() => onDataSourceChange(source.id)}
              className={`p-3 rounded-lg border transition-all ${
                filters.dataSource === source.id
                  ? 'border-blue-500 bg-blue-500/20 text-blue-400'
                  : isDayTime
                    ? 'border-slate-300 bg-slate-100/50 text-slate-600 hover:border-slate-400'
                    : 'border-slate-600 bg-slate-700/50 text-slate-300 hover:border-slate-500'
              }`}
            >
              <div className="text-sm font-medium">{source.name}</div>
              <div className={`text-xs mt-1 transition-colors duration-1000 ${
                isDayTime ? 'text-slate-500' : 'text-slate-400'
              }`}>{source.description}</div>
              {source.free && (
                <div className="text-xs text-green-400 mt-1">✓ Free</div>
              )}
            </button>
          ))}
        </div>
      </div>

      {isExpanded && (
        <div className="space-y-6">
          <div className={`rounded-lg p-4 transition-colors duration-1000 ${
            isDayTime ? 'bg-slate-100/60' : 'bg-slate-700/50'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-orange-400" />
                <span className={`text-sm font-medium transition-colors duration-1000 ${
                  isDayTime ? 'text-slate-600' : 'text-slate-300'
                }`}>Temperature Range</span>
              </div>
              <button
                onClick={() => toggleRangeFilter('temperature')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  filters.temperature.enabled
                    ? 'bg-orange-500 text-white'
                    : 'bg-slate-600 text-slate-400'
                }`}
              >
                {filters.temperature.enabled ? 'ON' : 'OFF'}
              </button>
            </div>
            {filters.temperature.enabled && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Min Temp</label>
                  <input
                    type="number"
                    value={filters.temperature.min}
                    onChange={(e) => updateRangeFilter('temperature', 'min', parseInt(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-600 text-white rounded-lg text-sm"
                    placeholder="Min"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Max Temp</label>
                  <input
                    type="number"
                    value={filters.temperature.max}
                    onChange={(e) => updateRangeFilter('temperature', 'max', parseInt(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-600 text-white rounded-lg text-sm"
                    placeholder="Max"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Wind Speed Range */}
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Wind className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-slate-300">Wind Speed Range</span>
              </div>
              <button
                onClick={() => toggleRangeFilter('windSpeed')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  filters.windSpeed.enabled
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-600 text-slate-400'
                }`}
              >
                {filters.windSpeed.enabled ? 'ON' : 'OFF'}
              </button>
            </div>
            {filters.windSpeed.enabled && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Min Wind (km/h)</label>
                  <input
                    type="number"
                    value={filters.windSpeed.min}
                    onChange={(e) => updateRangeFilter('windSpeed', 'min', parseInt(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-600 text-white rounded-lg text-sm"
                    placeholder="Min"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Max Wind (km/h)</label>
                  <input
                    type="number"
                    value={filters.windSpeed.max}
                    onChange={(e) => updateRangeFilter('windSpeed', 'max', parseInt(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-600 text-white rounded-lg text-sm"
                    placeholder="Max"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Humidity Range */}
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-medium text-slate-300">Humidity Range</span>
              </div>
              <button
                onClick={() => toggleRangeFilter('humidity')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  filters.humidity.enabled
                    ? 'bg-cyan-500 text-white'
                    : 'bg-slate-600 text-slate-400'
                }`}
              >
                {filters.humidity.enabled ? 'ON' : 'OFF'}
              </button>
            </div>
            {filters.humidity.enabled && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Min Humidity (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={filters.humidity.min}
                    onChange={(e) => updateRangeFilter('humidity', 'min', parseInt(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-600 text-white rounded-lg text-sm"
                    placeholder="Min"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Max Humidity (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={filters.humidity.max}
                    onChange={(e) => updateRangeFilter('humidity', 'max', parseInt(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-600 text-white rounded-lg text-sm"
                    placeholder="Max"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Additional Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => updateFilter('showAlerts', !filters.showAlerts)}
              className={`p-3 rounded-lg border transition-all ${
                filters.showAlerts
                  ? 'border-red-500 bg-red-500/20 text-red-400'
                  : 'border-slate-600 bg-slate-700/50 text-slate-300 hover:border-slate-500'
              }`}
            >
              <AlertTriangle className="w-5 h-5 mx-auto mb-2" />
              <div className="text-sm font-medium">Weather Alerts</div>
            </button>

            <button
              onClick={() => updateFilter('showMaps', !filters.showMaps)}
              className={`p-3 rounded-lg border transition-all ${
                filters.showMaps
                  ? 'border-green-500 bg-green-500/20 text-green-400'
                  : 'border-slate-600 bg-slate-700/50 text-slate-300 hover:border-slate-500'
              }`}
            >
              <Map className="w-5 h-5 mx-auto mb-2" />
              <div className="text-sm font-medium">Weather Maps</div>
            </button>

            <button
              onClick={() => updateFilter('showHistorical', !filters.showHistorical)}
              className={`p-3 rounded-lg border transition-all ${
                filters.showHistorical
                  ? 'border-purple-500 bg-purple-500/20 text-purple-400'
                  : 'border-slate-600 bg-slate-700/50 text-slate-300 hover:border-slate-500'
              }`}
            >
              <History className="w-5 h-5 mx-auto mb-2" />
              <div className="text-sm font-medium">Historical Data</div>
            </button>

            <button
              onClick={() => onToggleFavorite(filters.location)}
              className={`p-3 rounded-lg border transition-all ${
                favorites.some(fav => fav.name === filters.location)
                  ? 'border-yellow-500 bg-yellow-500/20 text-yellow-400'
                  : 'border-slate-600 bg-slate-700/50 text-slate-300 hover:border-slate-500'
              }`}
            >
              <Star className="w-5 h-5 mx-auto mb-2" />
              <div className="text-sm font-medium">Add to Favorites</div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
