'use client';

import { useState, useEffect, useRef } from 'react';
import { MapPin, Layers, Wind, Droplets, Thermometer } from 'lucide-react';

interface WeatherMapProps {
  location: string;
  lat?: number;
  lon?: number;
  weatherData?: {
    temp: number;
    condition: string;
    windSpeed: number;
    humidity: number;
    pressure: number;
  };
}

// interface MapMarker {
//   id: string;
//   lat: number;
//   lon: number;
//   type: 'current' | 'weather' | 'precipitation';
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   data?: any;
// }

export default function WeatherMap({ location, lat, lon, weatherData }: WeatherMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  // const [zoom, setZoom] = useState(10);
  const [mapType, setMapType] = useState<'satellite' | 'terrain' | 'roadmap'>('satellite');
  const [showWeather, setShowWeather] = useState(true);
  const [showPrecipitation, setShowPrecipitation] = useState(true);
  const [showWind, setShowWind] = useState(false);
  // const [markers, setMarkers] = useState<MapMarker[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  // Initialize map markers
  // useEffect(() => {
  //   if (lat && lon) {
  //     setMarkers([
  //       {
  //         id: 'current',
  //         lat,
  //         lon,
  //         type: 'current',
  //         data: { location, weatherData }
  //       }
  //     ]);
  //   }
  // }, [lat, lon, location, weatherData]);

  // Weather animation effect
  useEffect(() => {
    if (showWeather) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [showWeather]);

  // const handleZoomIn = () => {
  //   setZoom(prev => Math.min(prev + 2, 20));
  // };

  // const handleZoomOut = () => {
  //   setZoom(prev => Math.max(prev - 2, 1));
  // };

  // const handleReset = () => {
  //   setZoom(10);
  //   if (lat && lon) {
  //     // Reset to current location
  //   }
  // };

  // const getMapUrl = () => {
  //   if (!lat || !lon) return '';
  //   
  //   const baseUrl = 'https://api.mapbox.com/styles/v1/mapbox';
  //   const style = mapType === 'satellite' ? 'satellite-v9' : 
  //                 mapType === 'terrain' ? 'outdoors-v11' : 'streets-v11';
  //   
  //   return `${baseUrl}/${style}/static/${lon},${lat},${zoom},0/800x600@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw`;
  // };

  const getWeatherAnimation = () => {
    if (!weatherData) return '';
    
    const condition = weatherData.condition.toLowerCase();
    if (condition.includes('rain')) return 'rain';
    if (condition.includes('snow')) return 'snow';
    if (condition.includes('cloud')) return 'clouds';
    if (condition.includes('sun') || condition.includes('clear')) return 'sun';
    return 'default';
  };

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-blue-400" />
          <h3 className="text-xl font-bold text-white">Weather Map</h3>
          <span className="text-sm text-slate-400">{location}</span>
        </div>
        
        {/* <div className="flex items-center gap-2">
          <button
            onClick={handleZoomIn}
            className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4 text-slate-300" />
          </button>
          <button
            onClick={handleZoomOut}
            className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4 text-slate-300" />
          </button>
          <button
            onClick={handleReset}
            className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
            title="Reset View"
          >
            <RotateCcw className="w-4 h-4 text-slate-300" />
          </button>
        </div> */}
      </div>

      {/* Map Controls */}
      <div className="mb-4 flex flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-slate-400" />
          <span className="text-sm text-slate-300">Map Type:</span>
          <select
            value={mapType}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            onChange={(e) => setMapType(e.target.value as any)}
            className="px-3 py-1 bg-slate-700 text-white rounded-lg text-sm border border-slate-600"
          >
            <option value="satellite">Satellite</option>
            <option value="terrain">Terrain</option>
            <option value="roadmap">Road Map</option>
          </select>
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={showWeather}
              onChange={(e) => setShowWeather(e.target.checked)}
              className="rounded"
            />
            Weather
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={showPrecipitation}
              onChange={(e) => setShowPrecipitation(e.target.checked)}
              className="rounded"
            />
            Precipitation
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={showWind}
              onChange={(e) => setShowWind(e.target.checked)}
              className="rounded"
            />
            Wind
          </label>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative bg-slate-900 rounded-lg overflow-hidden">
        <div 
          ref={mapRef}
          className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative"
        >
          {/* Map Background */}
          {lat && lon ? (
            <div className="w-full h-full relative">
              {/* Simulated Map Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-blue-900/20 to-gray-900/20"></div>
              
              {/* Weather Animations Overlay */}
              {showWeather && (
                <div className={`absolute inset-0 pointer-events-none ${isAnimating ? 'animate-pulse' : ''}`}>
                  {/* Rain Animation */}
                  {getWeatherAnimation() === 'rain' && (
                    <div className="absolute inset-0 opacity-30">
                      {[...Array(50)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-0.5 h-4 bg-blue-400 animate-rain"
                          style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 2}s`,
                            animationDuration: `${0.5 + Math.random() * 1}s`
                          }}
                        ></div>
                      ))}
                    </div>
                  )}

                  {/* Snow Animation */}
                  {getWeatherAnimation() === 'snow' && (
                    <div className="absolute inset-0 opacity-40">
                      {[...Array(30)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-1 bg-white rounded-full animate-snow"
                          style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${3 + Math.random() * 2}s`
                          }}
                        ></div>
                      ))}
                    </div>
                  )}

                  {/* Cloud Animation */}
                  {getWeatherAnimation() === 'clouds' && (
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-4 left-4 w-16 h-8 bg-gray-400 rounded-full animate-cloud-float"></div>
                      <div className="absolute top-8 right-8 w-12 h-6 bg-gray-300 rounded-full animate-cloud-float" style={{animationDelay: '1s'}}></div>
                      <div className="absolute top-12 left-1/2 w-20 h-10 bg-gray-500 rounded-full animate-cloud-float" style={{animationDelay: '2s'}}></div>
                    </div>
                  )}

                  {/* Sun Animation */}
                  {getWeatherAnimation() === 'sun' && (
                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-yellow-400 rounded-full animate-pulse"></div>
                      <div className="absolute top-1/4 right-1/4 w-16 h-16 border-4 border-yellow-300 rounded-full animate-ping"></div>
                    </div>
                  )}

                  {/* Wind Animation */}
                  {showWind && weatherData && (
                    <div className="absolute inset-0 opacity-40">
                      {[...Array(20)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-8 h-0.5 bg-white animate-wind"
                          style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 2}s`,
                            animationDuration: `${1 + Math.random() * 2}s`
                          }}
                        ></div>
                      ))}
                    </div>
                  )}

                  {/* Precipitation Overlay */}
                  {showPrecipitation && weatherData && (
                    <div className="absolute inset-0 opacity-20">
                      <div className="w-full h-full bg-gradient-to-b from-blue-500/10 via-transparent to-transparent"></div>
                    </div>
                  )}
                </div>
              )}

              {/* Current Location Marker */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  {/* Pulsing Location Ring */}
                  <div className="absolute inset-0 w-8 h-8 border-4 border-blue-500 rounded-full animate-ping"></div>
                  <div className="absolute inset-0 w-8 h-8 border-4 border-blue-400 rounded-full animate-pulse"></div>
                  
                  {/* Location Pin */}
                  <div className="relative w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              {/* Weather Info Overlay */}
              {weatherData && (
                <div className="absolute top-4 left-4 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 max-w-xs">
                  <div className="flex items-center gap-2 mb-2">
                    <Thermometer className="w-4 h-4 text-orange-400" />
                    <span className="text-white font-bold">{Math.round(weatherData.temp)}°</span>
                  </div>
                  <div className="text-sm text-slate-300 mb-2">{weatherData.condition}</div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                    <div className="flex items-center gap-1">
                      <Wind className="w-3 h-3" />
                      {weatherData.windSpeed} km/h
                    </div>
                    <div className="flex items-center gap-1">
                      <Droplets className="w-3 h-3" />
                      {weatherData.humidity}%
                    </div>
                  </div>
                </div>
              )}

              {/* Coordinates Display */}
              <div className="absolute bottom-4 right-4 bg-slate-800/90 backdrop-blur-sm rounded-lg p-2 text-xs text-slate-400">
                {lat.toFixed(4)}, {lon.toFixed(4)}
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-slate-400" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Weather Map</h4>
              <p className="text-slate-400">
                Location coordinates needed for map display
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Map Legend */}
      <div className="mt-4 bg-slate-700/50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-slate-300 mb-3">Map Legend</h4>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-slate-400">Current Location</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-slate-400">Weather Station</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-slate-400">Weather Alert</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-slate-400">High Temperature</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
              <span className="text-slate-400">Low Temperature</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-slate-400">Precipitation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
