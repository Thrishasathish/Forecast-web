'use client';

import { WeatherData } from '@/types/weather';
import { MapPin, Wind, Droplets, Eye, Gauge } from 'lucide-react';

interface CurrentWeatherProps {
  weather: WeatherData;
  unit: 'celsius' | 'fahrenheit';
  isDayTime?: boolean;
}

export default function CurrentWeather({ weather, unit, isDayTime = true }: CurrentWeatherProps) {
  const temp = unit === 'celsius' ? weather.current.temp_c : weather.current.temp_f;
  const feelsLike = unit === 'celsius' ? weather.current.feelslike_c : weather.current.feelslike_f;
  const windSpeed = weather.current.wind_kph;
  const pressure = weather.current.pressure_mb;
  const visibility = weather.current.vis_km;

  return (
    <div className={`backdrop-blur-sm rounded-2xl p-6 shadow-2xl transition-colors duration-1000 ${
      isDayTime 
        ? 'bg-white/90 border border-slate-200' 
        : 'bg-gradient-to-br from-slate-800 to-slate-900'
    }`}>
      <div className="text-center mb-6">
        <div className={`flex items-center justify-center gap-2 mb-2 transition-colors duration-1000 ${
          isDayTime ? 'text-slate-600' : 'text-slate-300'
        }`}>
          <MapPin className="w-4 h-4" />
          <span className="text-lg font-medium">
            {weather.location.name}, {weather.location.country}
          </span>
        </div>
        <p className={`text-sm transition-colors duration-1000 ${
          isDayTime ? 'text-slate-500' : 'text-slate-400'
        }`}>
          {new Date(weather.location.localtime).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>
      </div>

      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          {weather.current.condition.icon ? (
            <img
              src={weather.current.condition.icon}
              alt={weather.current.condition.text}
              className="w-24 h-24"
            />
          ) : (
            <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-colors duration-1000 ${
              isDayTime ? 'bg-slate-200' : 'bg-slate-700'
            }`}>
              <span className="text-4xl">🌤️</span>
            </div>
          )}
        </div>
        <div className={`text-6xl font-bold mb-2 transition-colors duration-1000 ${
          isDayTime ? 'text-slate-800' : 'text-white'
        }`}>
          {Math.round(temp)}°
        </div>
        <div className={`text-xl mb-2 transition-colors duration-1000 ${
          isDayTime ? 'text-slate-600' : 'text-slate-300'
        }`}>
          {weather.current.condition.text}
        </div>
        <div className={`transition-colors duration-1000 ${
          isDayTime ? 'text-slate-500' : 'text-slate-400'
        }`}>
          Feels like {Math.round(feelsLike)}°
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className={`rounded-lg p-4 text-center transition-colors duration-1000 ${
          isDayTime ? 'bg-slate-100/80' : 'bg-slate-700/50'
        }`}>
          <Wind className="w-5 h-5 text-blue-400 mx-auto mb-2" />
          <div className={`text-2xl font-bold transition-colors duration-1000 ${
            isDayTime ? 'text-slate-800' : 'text-white'
          }`}>{windSpeed} km/h</div>
          <div className={`text-sm transition-colors duration-1000 ${
            isDayTime ? 'text-slate-500' : 'text-slate-400'
          }`}>Wind Speed</div>
        </div>

        <div className={`rounded-lg p-4 text-center transition-colors duration-1000 ${
          isDayTime ? 'bg-slate-100/80' : 'bg-slate-700/50'
        }`}>
          <Droplets className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
          <div className={`text-2xl font-bold transition-colors duration-1000 ${
            isDayTime ? 'text-slate-800' : 'text-white'
          }`}>{weather.current.humidity}%</div>
          <div className={`text-sm transition-colors duration-1000 ${
            isDayTime ? 'text-slate-500' : 'text-slate-400'
          }`}>Humidity</div>
        </div>

        <div className={`rounded-lg p-4 text-center transition-colors duration-1000 ${
          isDayTime ? 'bg-slate-100/80' : 'bg-slate-700/50'
        }`}>
          <Gauge className="w-5 h-5 text-orange-400 mx-auto mb-2" />
          <div className={`text-2xl font-bold transition-colors duration-1000 ${
            isDayTime ? 'text-slate-800' : 'text-white'
          }`}>{pressure} mb</div>
          <div className={`text-sm transition-colors duration-1000 ${
            isDayTime ? 'text-slate-500' : 'text-slate-400'
          }`}>Pressure</div>
        </div>

        <div className={`rounded-lg p-4 text-center transition-colors duration-1000 ${
          isDayTime ? 'bg-slate-100/80' : 'bg-slate-700/50'
        }`}>
          <Eye className="w-5 h-5 text-purple-400 mx-auto mb-2" />
          <div className={`text-2xl font-bold transition-colors duration-1000 ${
            isDayTime ? 'text-slate-800' : 'text-white'
          }`}>{visibility} km</div>
          <div className={`text-sm transition-colors duration-1000 ${
            isDayTime ? 'text-slate-500' : 'text-slate-400'
          }`}>Visibility</div>
        </div>
      </div>
    </div>
  );
}
