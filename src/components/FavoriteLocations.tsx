'use client';

import { Star, MapPin, Trash2, Plus } from 'lucide-react';
import { FavoriteLocation } from '@/types/weather';

interface FavoriteLocationsProps {
  favorites: FavoriteLocation[];
  onRemoveFavorite: (id: string) => void;
  onSelectLocation: (location: string) => void;
  onAddCurrentLocation: () => void;
  isDayTime?: boolean;
}

export default function FavoriteLocations({ 
  favorites, 
  onRemoveFavorite, 
  onSelectLocation,
  onAddCurrentLocation,
  isDayTime = true
}: FavoriteLocationsProps) {
  if (favorites.length === 0) {
    return (
      <div className={`backdrop-blur-sm rounded-2xl p-6 shadow-xl mb-6 transition-colors duration-1000 ${
        isDayTime 
          ? 'bg-white/80 border border-slate-200' 
          : 'bg-slate-800/80'
      }`}>
        <div className="flex items-center gap-3 mb-4">
          <Star className="w-5 h-5 text-yellow-400" />
          <h3 className={`text-xl font-bold transition-colors duration-1000 ${
            isDayTime ? 'text-slate-800' : 'text-white'
          }`}>Favorite Locations</h3>
        </div>
        <div className="text-center py-8">
          <Star className={`w-12 h-12 mx-auto mb-4 transition-colors duration-1000 ${
            isDayTime ? 'text-slate-400' : 'text-slate-600'
          }`} />
          <p className={`mb-4 transition-colors duration-1000 ${
            isDayTime ? 'text-slate-500' : 'text-slate-400'
          }`}>No favorite locations yet</p>
          <button
            onClick={onAddCurrentLocation}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors mx-auto"
          >
            <Plus className="w-4 h-4" />
            Add Current Location
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`backdrop-blur-sm rounded-2xl p-6 shadow-xl mb-6 transition-colors duration-1000 ${
      isDayTime 
        ? 'bg-white/80 border border-slate-200' 
        : 'bg-slate-800/80'
    }`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Star className="w-5 h-5 text-yellow-400" />
          <h3 className={`text-xl font-bold transition-colors duration-1000 ${
            isDayTime ? 'text-slate-800' : 'text-white'
          }`}>Favorite Locations</h3>
          <span className={`text-sm px-2 py-1 rounded-full transition-colors duration-1000 ${
            isDayTime 
              ? 'bg-slate-200 text-slate-600' 
              : 'bg-slate-700 text-slate-300'
          }`}>
            {favorites.length}
          </span>
        </div>
        <button
          onClick={onAddCurrentLocation}
          className={`p-2 rounded-lg transition-colors ${
            isDayTime 
              ? 'bg-slate-200 hover:bg-slate-300' 
              : 'bg-slate-700 hover:bg-slate-600'
          }`}
          title="Add Current Location"
        >
          <Plus className={`w-4 h-4 transition-colors duration-1000 ${
            isDayTime ? 'text-slate-600' : 'text-slate-300'
          }`} />
        </button>
      </div>

      <div className="space-y-3">
        {favorites.map((favorite) => (
          <div
            key={favorite.id}
            className={`flex items-center justify-between p-3 rounded-lg transition-colors group ${
              isDayTime 
                ? 'bg-slate-100/60 hover:bg-slate-200/80' 
                : 'bg-slate-700/50 hover:bg-slate-700/70'
            }`}
          >
            <button
              onClick={() => onSelectLocation(favorite.name)}
              className="flex items-center gap-3 flex-1 text-left hover:text-blue-400 transition-colors"
            >
              <MapPin className={`w-4 h-4 flex-shrink-0 transition-colors duration-1000 ${
                isDayTime ? 'text-slate-500' : 'text-slate-400'
              }`} />
              <div>
                <div className={`font-medium transition-colors duration-1000 ${
                  isDayTime ? 'text-slate-800' : 'text-white'
                }`}>{favorite.name}</div>
                <div className={`text-sm transition-colors duration-1000 ${
                  isDayTime ? 'text-slate-500' : 'text-slate-400'
                }`}>{favorite.country}</div>
                {favorite.lat && favorite.lon && (
                  <div className={`text-xs transition-colors duration-1000 ${
                    isDayTime ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    {favorite.lat.toFixed(2)}, {favorite.lon.toFixed(2)}
                  </div>
                )}
              </div>
            </button>
            
            <div className="flex items-center gap-2">
              <div className={`text-xs transition-colors duration-1000 ${
                isDayTime ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {new Date(favorite.addedAt).toLocaleDateString()}
              </div>
              <button
                onClick={() => onRemoveFavorite(favorite.id)}
                className="p-1 hover:bg-red-500/20 rounded transition-colors opacity-0 group-hover:opacity-100"
                title="Remove from favorites"
              >
                <Trash2 className="w-4 h-4 text-red-400" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className={`mt-4 pt-4 border-t transition-colors duration-1000 ${
        isDayTime ? 'border-slate-200' : 'border-slate-700'
      }`}>
        <p className={`text-xs text-center transition-colors duration-1000 ${
          isDayTime ? 'text-slate-400' : 'text-slate-500'
        }`}>
          Click on a location to view weather • Add current location to favorites
        </p>
      </div>
    </div>
  );
}
