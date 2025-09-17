'use client';

import { useEffect, useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { MapPin, ZoomIn, ZoomOut, RotateCcw, Layers, Wind, Droplets, Thermometer, RefreshCw } from 'lucide-react';

// Dynamically import Leaflet components to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then((mod) => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then((mod) => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then((mod) => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), { ssr: false });
const CircleMarker = dynamic(() => import('react-leaflet').then((mod) => mod.CircleMarker), { ssr: false });

// Import useMap normally since it's a hook
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let useMap: any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let L: any;
if (typeof window !== 'undefined') {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  useMap = require('react-leaflet').useMap;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  L = require('leaflet');
  
  // Fix for default markers in Leaflet with Next.js
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  });
}

interface WeatherMapLeafletProps {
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
  isDayTime?: boolean;
}

// Component to handle map centering
function MapCenter({ lat, lon, zoom, onMapReady }: { 
  lat: number; 
  lon: number; 
  zoom: number; 
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onMapReady: (map: any) => void;
}) {
  const map = useMap();
  
  useEffect(() => {
    if (map) {
      onMapReady(map);
      map.setView([lat, lon], zoom);
    }
  }, [map, lat, lon, zoom, onMapReady]);
  
  return null;
}

// Custom marker component with proper icon
function CustomMarker({ position, children }: { position: [number, number]; children: React.ReactNode }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [icon, setIcon] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && L) {
      // Create a custom icon
      const customIcon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div style="
            background: #3b82f6;
            width: 30px;
            height: 30px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            border: 3px solid white;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
          ">
            <div style="
              transform: rotate(45deg);
              color: white;
              font-size: 16px;
              font-weight: bold;
            ">📍</div>
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30]
      });
      setIcon(customIcon);
    }
  }, []);

  if (!icon) return null;

  return (
    <Marker position={position} icon={icon}>
      {children}
    </Marker>
  );
}

export default function WeatherMapLeaflet({ location, lat, lon, weatherData, isDayTime = true }: WeatherMapLeafletProps) {
  const [mapType, setMapType] = useState<'osm' | 'carto' | 'opentopomap'>('osm');
  const [showWeather, setShowWeather] = useState(true);
  const [showPrecipitation, setShowPrecipitation] = useState(true);
  const [showWind, setShowWind] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [zoom, setZoom] = useState(12);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapRef = useRef<any>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleMapReady = (map: any) => {
    mapRef.current = map;
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 2, 18));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 2, 1));
  };

  const handleReset = () => {
    setZoom(12);
    if (lat && lon && mapRef.current) {
      mapRef.current.setView([lat, lon], 12);
    }
  };

  const goToCurrentLocation = () => {
    if (lat && lon && mapRef.current) {
      mapRef.current.setView([lat, lon], 12);
      setZoom(12);
    }
  };

  const getTileLayerUrl = () => {
    switch (mapType) {
      case 'carto':
        return 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
      case 'opentopomap':
        return 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png';
      default:
        return 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    }
  };

  const getAttribution = () => {
    switch (mapType) {
      case 'carto':
        return '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';
      case 'opentopomap':
        return 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)';
      default:
        return '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
    }
  };

  const getTemperatureColor = (temp: number) => {
    if (temp >= 30) return '#ff4444'; // Hot - Red
    if (temp >= 20) return '#ffaa44'; // Warm - Orange
    if (temp >= 10) return '#44ff44'; // Mild - Green
    if (temp >= 0) return '#44aaff'; // Cool - Blue
    return '#4444ff'; // Cold - Dark Blue
  };

  if (!isClient || !lat || !lon) {
    return (
      <div className={`backdrop-blur-sm rounded-2xl p-6 shadow-xl transition-colors duration-1000 ${
        isDayTime 
          ? 'bg-white/80 border border-slate-200' 
          : 'bg-slate-800/80'
      }`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-blue-400" />
            <h3 className={`text-xl font-bold transition-colors duration-1000 ${
              isDayTime ? 'text-slate-800' : 'text-white'
            }`}>Weather Map</h3>
            <span className={`text-sm transition-colors duration-1000 ${
              isDayTime ? 'text-slate-500' : 'text-slate-400'
            }`}>{location}</span>
          </div>
        </div>
        
        <div className={`aspect-video rounded-lg flex items-center justify-center transition-colors duration-1000 ${
          isDayTime ? 'bg-slate-100' : 'bg-slate-900'
        }`}>
          <div className="text-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors duration-1000 ${
              isDayTime ? 'bg-slate-200' : 'bg-slate-700'
            }`}>
              <MapPin className={`w-8 h-8 transition-colors duration-1000 ${
                isDayTime ? 'text-slate-500' : 'text-slate-400'
              }`} />
            </div>
            <h4 className={`text-lg font-semibold mb-2 transition-colors duration-1000 ${
              isDayTime ? 'text-slate-800' : 'text-white'
            }`}>Loading Map...</h4>
            <p className={`transition-colors duration-1000 ${
              isDayTime ? 'text-slate-500' : 'text-slate-400'
            }`}>
              {!lat || !lon ? 'Location coordinates needed for map display' : 'Initializing map...'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`backdrop-blur-sm rounded-2xl p-6 shadow-xl transition-colors duration-1000 ${
      isDayTime 
        ? 'bg-white/80 border border-slate-200' 
        : 'bg-slate-800/80'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-blue-400" />
          <h3 className={`text-xl font-bold transition-colors duration-1000 ${
            isDayTime ? 'text-slate-800' : 'text-white'
          }`}>Interactive Weather Map</h3>
          <span className={`text-sm transition-colors duration-1000 ${
            isDayTime ? 'text-slate-500' : 'text-slate-400'
          }`}>{location}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleZoomIn}
            className={`p-2 rounded-lg transition-colors ${
              isDayTime 
                ? 'bg-slate-200 hover:bg-slate-300' 
                : 'bg-slate-700 hover:bg-slate-600'
            }`}
            title="Zoom In"
          >
            <ZoomIn className={`w-4 h-4 transition-colors duration-1000 ${
              isDayTime ? 'text-slate-600' : 'text-slate-300'
            }`} />
          </button>
          <button
            onClick={handleZoomOut}
            className={`p-2 rounded-lg transition-colors ${
              isDayTime 
                ? 'bg-slate-200 hover:bg-slate-300' 
                : 'bg-slate-700 hover:bg-slate-600'
            }`}
            title="Zoom Out"
          >
            <ZoomOut className={`w-4 h-4 transition-colors duration-1000 ${
              isDayTime ? 'text-slate-600' : 'text-slate-300'
            }`} />
          </button>
          <button
            onClick={handleReset}
            className={`p-2 rounded-lg transition-colors ${
              isDayTime 
                ? 'bg-slate-200 hover:bg-slate-300' 
                : 'bg-slate-700 hover:bg-slate-600'
            }`}
            title="Reset to Current Location"
          >
            <RotateCcw className={`w-4 h-4 transition-colors duration-1000 ${
              isDayTime ? 'text-slate-600' : 'text-slate-300'
            }`} />
          </button>
          <button
            className={`p-2 rounded-lg transition-colors ${
              isDayTime 
                ? 'bg-slate-200 hover:bg-slate-300' 
                : 'bg-slate-700 hover:bg-slate-600'
            }`}
            title="Refresh Map"
          >
            <RefreshCw className={`w-4 h-4 transition-colors duration-1000 ${
              isDayTime ? 'text-slate-600' : 'text-slate-300'
            }`} />
          </button>
        </div>
      </div>

      {/* Map Controls */}
      <div className="mb-4 flex flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-slate-400" />
          <span className="text-sm text-slate-300">Map Style:</span>
          <select
            value={mapType}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            onChange={(e) => setMapType(e.target.value as any)}
            className="px-3 py-1 bg-slate-700 text-white rounded-lg text-sm border border-slate-600"
          >
            <option value="osm">OpenStreetMap</option>
            <option value="carto">CartoDB</option>
            <option value="opentopomap">OpenTopoMap</option>
          </select>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={goToCurrentLocation}
            className="flex items-center gap-2 px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
          >
            <MapPin className="w-4 h-4" />
            Go to Current Location
          </button>
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <span>Zoom: {zoom}</span>
          </div>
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
        <div className="aspect-video">
          <MapContainer
            center={[lat, lon]}
            zoom={zoom}
            style={{ height: '100%', width: '100%' }}
            className="rounded-lg"
            whenReady={() => {
              // Map is ready, but we'll get the reference from MapCenter component
            }}
          >
            <MapCenter lat={lat} lon={lon} zoom={zoom} onMapReady={handleMapReady} />
            <TileLayer
              url={getTileLayerUrl()}
              attribution={getAttribution()}
            />
            
            {/* Current Location Marker */}
            <CustomMarker position={[lat, lon]}>
              <Popup>
                <div className="p-2">
                  <h3 className="font-bold text-lg text-slate-800">{location}</h3>
                  {weatherData && (
                    <div className="mt-2 space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <Thermometer className="w-4 h-4 text-orange-500" />
                        <span className="font-semibold">{Math.round(weatherData.temp)}°C</span>
                      </div>
                      <div className="text-slate-600">{weatherData.condition}</div>
                      <div className="flex items-center gap-2">
                        <Wind className="w-4 h-4 text-blue-500" />
                        <span>{weatherData.windSpeed} km/h</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Droplets className="w-4 h-4 text-cyan-500" />
                        <span>{weatherData.humidity}%</span>
                      </div>
                    </div>
                  )}
                </div>
              </Popup>
            </CustomMarker>

            {/* Temperature Circle */}
            {showWeather && weatherData && (
              <CircleMarker
                center={[lat, lon]}
                radius={15}
                pathOptions={{
                  color: getTemperatureColor(weatherData.temp),
                  fillColor: getTemperatureColor(weatherData.temp),
                  fillOpacity: 0.3,
                  weight: 2
                }}
              >
                <Popup>
                  <div className="text-center">
                    <div className="text-lg font-bold" style={{ color: getTemperatureColor(weatherData.temp) }}>
                      {Math.round(weatherData.temp)}°C
                    </div>
                    <div className="text-sm text-slate-600">Temperature Zone</div>
                  </div>
                </Popup>
              </CircleMarker>
            )}

            {/* Precipitation Circle */}
            {showPrecipitation && weatherData && weatherData.humidity > 70 && (
              <CircleMarker
                center={[lat + 0.01, lon + 0.01]}
                radius={20}
                pathOptions={{
                  color: '#3b82f6',
                  fillColor: '#3b82f6',
                  fillOpacity: 0.2,
                  weight: 1,
                  dashArray: '5, 5'
                }}
              >
                <Popup>
                  <div className="text-center">
                    <div className="text-blue-600 font-bold">High Humidity</div>
                    <div className="text-sm text-slate-600">{weatherData.humidity}%</div>
                  </div>
                </Popup>
              </CircleMarker>
            )}

            {/* Wind Direction Indicator */}
            {showWind && weatherData && (
              <CircleMarker
                center={[lat - 0.01, lon - 0.01]}
                radius={10}
                pathOptions={{
                  color: '#10b981',
                  fillColor: '#10b981',
                  fillOpacity: 0.4,
                  weight: 2
                }}
              >
                <Popup>
                  <div className="text-center">
                    <div className="text-green-600 font-bold">Wind</div>
                    <div className="text-sm text-slate-600">{weatherData.windSpeed} km/h</div>
                  </div>
                </Popup>
              </CircleMarker>
            )}
          </MapContainer>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`rounded-lg p-4 transition-colors duration-1000 ${
          isDayTime ? 'bg-slate-100/60' : 'bg-slate-700/50'
        }`}>
          <h4 className={`text-sm font-medium mb-3 transition-colors duration-1000 ${
            isDayTime ? 'text-slate-600' : 'text-slate-300'
          }`}>Map Information</h4>
          <div className={`space-y-2 text-xs transition-colors duration-1000 ${
            isDayTime ? 'text-slate-500' : 'text-slate-400'
          }`}>
            <div>Location: {lat.toFixed(4)}, {lon.toFixed(4)}</div>
            <div>Map Style: {mapType.toUpperCase()}</div>
            <div>Data Source: OpenStreetMap</div>
            <div>Free & Open Source</div>
          </div>
        </div>

        <div className={`rounded-lg p-4 transition-colors duration-1000 ${
          isDayTime ? 'bg-slate-100/60' : 'bg-slate-700/50'
        }`}>
          <h4 className={`text-sm font-medium mb-3 transition-colors duration-1000 ${
            isDayTime ? 'text-slate-600' : 'text-slate-300'
          }`}>Weather Overlays</h4>
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getTemperatureColor(weatherData?.temp || 20) }}></div>
              <span className={`transition-colors duration-1000 ${
                isDayTime ? 'text-slate-500' : 'text-slate-400'
              }`}>Temperature Zone</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className={`transition-colors duration-1000 ${
                isDayTime ? 'text-slate-500' : 'text-slate-400'
              }`}>High Humidity Area</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className={`transition-colors duration-1000 ${
                isDayTime ? 'text-slate-500' : 'text-slate-400'
              }`}>Wind Indicator</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
