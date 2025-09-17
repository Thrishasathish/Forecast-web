'use client';

import { MapPin, RefreshCw, Layers, Settings } from 'lucide-react';
import { useState } from 'react';

interface WeatherRadarProps {
  location: string;
  lat?: number;
  lon?: number;
}

export default function WeatherRadar({ location, lat, lon }: WeatherRadarProps) {
  const [mapType, setMapType] = useState<'precipitation' | 'temperature' | 'wind' | 'clouds'>('precipitation');
  const [animation, setAnimation] = useState<'static' | 'loop'>('static');

  const mapTypes = [
    { id: 'precipitation', label: 'Precipitation', color: 'text-blue-400' },
    { id: 'temperature', label: 'Temperature', color: 'text-red-400' },
    { id: 'wind', label: 'Wind', color: 'text-green-400' },
    { id: 'clouds', label: 'Clouds', color: 'text-gray-400' }
  ];

  // const getMapUrl = () => {
  //   const baseUrl = 'https://tile.openweathermap.org/map';
  //   const layer = mapType;
  //   const zoom = 6;
  //   const x = lon ? Math.floor((lon + 180) / 360 * Math.pow(2, zoom)) : 0;
  //   const y = lat ? Math.floor((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, zoom)) : 0;
  //   
  //   return `${baseUrl}/${layer}/${zoom}/${x}/${y}.png`;
  // };

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-blue-400" />
          <h3 className="text-xl font-bold text-white">Weather Radar</h3>
          <span className="text-sm text-slate-400">{location}</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
            <RefreshCw className="w-4 h-4 text-slate-300" />
          </button>
          <button className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
            <Settings className="w-4 h-4 text-slate-300" />
          </button>
        </div>
      </div>

      {/* Map Type Selector */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-4 h-4 text-slate-400" />
          <span className="text-sm font-medium text-slate-300">Map Layer</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {mapTypes.map((type) => (
            <button
              key={type.id}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onClick={() => setMapType(type.id as any)}
              className={`p-3 rounded-lg border transition-all ${
                mapType === type.id
                  ? 'border-blue-500 bg-blue-500/20 text-blue-400'
                  : 'border-slate-600 bg-slate-700/50 text-slate-300 hover:border-slate-500'
              }`}
            >
              <div className={`text-sm font-medium ${type.color}`}>
                {type.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Radar Map Container */}
      <div className="relative bg-slate-900 rounded-lg overflow-hidden mb-4">
        <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
          {lat && lon ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                <MapPin className="w-8 h-8 text-blue-400" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Weather Radar</h4>
              <p className="text-slate-400 mb-4">
                {mapType.charAt(0).toUpperCase() + mapType.slice(1)} map for {location}
              </p>
              <div className="text-sm text-slate-500">
                Coordinates: {lat.toFixed(4)}, {lon.toFixed(4)}
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-600/50 rounded-full flex items-center justify-center mb-4 mx-auto">
                <MapPin className="w-8 h-8 text-slate-400" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Weather Radar</h4>
              <p className="text-slate-400">
                Location coordinates needed for radar display
              </p>
            </div>
          )}
        </div>
        
        {/* Map Overlay Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button
            onClick={() => setAnimation(animation === 'static' ? 'loop' : 'static')}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
              animation === 'loop'
                ? 'bg-green-500 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            {animation === 'loop' ? 'Loop ON' : 'Static'}
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="bg-slate-700/50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-slate-300 mb-3">Legend</h4>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-slate-400">Light Rain</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-slate-400">Moderate Rain</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded"></div>
              <span className="text-slate-400">Heavy Rain</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span className="text-slate-400">Very Heavy Rain</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded"></div>
              <span className="text-slate-400">Extreme Rain</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-500 rounded"></div>
              <span className="text-slate-400">No Data</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
