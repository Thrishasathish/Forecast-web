'use client';

import { WeatherData } from '@/types/weather';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HourlyForecastProps {
  weather: WeatherData;
  unit: 'celsius' | 'fahrenheit';
}

export default function HourlyForecast({ weather, unit }: HourlyForecastProps) {
  const formatTime = (timeString: string) => {
    if (!timeString) return '00:00';
    
    // Handle different time formats from the API
    let time = timeString;
    
    // If it contains a space, take the second part (time portion)
    if (timeString.includes(' ')) {
      const parts = timeString.split(' ');
      time = parts[1] || parts[0];
    }
    
    // If it's in HHMM format, convert to HH:MM
    if (time.length === 4 && !time.includes(':')) {
      return `${time.substring(0, 2)}:${time.substring(2, 4)}`;
    }
    
    // If it already has a colon, return first 5 characters
    if (time.includes(':')) {
      return time.substring(0, 5);
    }
    
    // Fallback
    return time.substring(0, 5) || '00:00';
  };

  const hourlyData = weather.forecast.forecastday[0]?.hour || [];

  if (!hourlyData || hourlyData.length === 0) {
    return (
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
        <h3 className="text-xl font-bold text-white mb-4">Hourly Forecast</h3>
        <div className="text-center text-slate-400 py-8">
          No hourly data available
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Hourly Forecast</h3>
        <div className="flex gap-2">
          <button className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
            <ChevronLeft className="w-4 h-4 text-slate-300" />
          </button>
          <button className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </button>
        </div>
      </div>

      <div className="relative">
        {/* Temperature Line Chart Background */}
        <div className="absolute inset-0 flex items-end justify-between px-4 pb-8">
          {hourlyData.map((hour, index) => {
            const temp = unit === 'celsius' ? hour.temp_c : hour.temp_f;
            const maxTemp = Math.max(...hourlyData.map(h => unit === 'celsius' ? h.temp_c : h.temp_f));
            const minTemp = Math.min(...hourlyData.map(h => unit === 'celsius' ? h.temp_c : h.temp_f));
            const height = ((temp - minTemp) / (maxTemp - minTemp)) * 100;
            
            return (
              <div
                key={index}
                className="w-1 bg-gradient-to-t from-blue-500/30 to-cyan-500/30 rounded-full"
                style={{ height: `${Math.max(height, 10)}%` }}
              />
            );
          })}
        </div>

        {/* Hourly Data */}
        <div className="flex justify-between items-end pb-8">
          {hourlyData.map((hour, index) => {
            const temp = unit === 'celsius' ? hour.temp_c : hour.temp_f;
            const isCurrentHour = index === 1; // Assuming current hour is at index 1
            
            return (
              <div key={index} className="flex flex-col items-center gap-2 relative">
                {/* Temperature */}
                <div className={`text-sm font-bold ${
                  isCurrentHour ? 'text-orange-400' : 'text-white'
                }`}>
                  {Math.round(temp)}°
                </div>
                
                {/* Current time indicator */}
                {isCurrentHour && (
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                )}
                
                {/* Weather Icon */}
                {hour.condition.icon ? (
                  <img
                    src={hour.condition.icon}
                    alt={hour.condition.text}
                    className="w-8 h-8"
                  />
                ) : (
                  <div className="w-8 h-8 bg-slate-600 rounded-full flex items-center justify-center">
                    <span className="text-sm">🌤️</span>
                  </div>
                )}
                
                {/* Time */}
                <div className="text-xs text-slate-400">
                  {formatTime(hour.time)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
