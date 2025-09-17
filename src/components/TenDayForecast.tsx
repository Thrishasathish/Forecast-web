'use client';

import { WeatherData } from '@/types/weather';
import { Droplets, Wind, Eye, Gauge } from 'lucide-react';

interface TenDayForecastProps {
  weather: WeatherData;
  unit: 'celsius' | 'fahrenheit';
}

export default function TenDayForecast({ weather, unit }: TenDayForecastProps) {
  const formatDay = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // For now, we'll use the 5-day data and extend it conceptually
  const extendedForecast = weather.forecast.forecastday;

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
      <h3 className="text-xl font-bold text-white mb-6">10-Day Extended Forecast</h3>
      
      <div className="space-y-4">
        {extendedForecast.map((day, index) => {
          const maxTemp = unit === 'celsius' ? day.day.maxtemp_c : day.day.maxtemp_f;
          const minTemp = unit === 'celsius' ? day.day.mintemp_c : day.day.mintemp_f;
          
          return (
            <div
              key={day.date}
              className={`p-4 rounded-lg transition-all duration-200 ${
                index === 0 
                  ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-l-4 border-blue-500' 
                  : 'bg-slate-700/50 hover:bg-slate-700/70'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                  <div className="text-center min-w-[80px]">
                    <div className="text-sm font-medium text-slate-300">
                      {index === 0 ? 'Today' : formatDay(day.date)}
                    </div>
                    <div className="text-xs text-slate-500">
                      {formatDate(day.date)}
                    </div>
                  </div>
                  
                  {day.day.condition.icon ? (
                    <img
                      src={day.day.condition.icon}
                      alt={day.day.condition.text}
                      className="w-12 h-12"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-slate-600 rounded-full flex items-center justify-center">
                      <span className="text-lg">🌤️</span>
                    </div>
                  )}
                  
                  <div className="flex-1">
                    <div className="text-slate-300 font-medium">
                      {day.day.condition.text}
                    </div>
                    <div className="text-sm text-slate-400">
                      {day.day.daily_chance_of_rain > 0 && (
                        <span className="flex items-center gap-1">
                          <Droplets className="w-3 h-3" />
                          {day.day.daily_chance_of_rain}% chance of rain
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-2xl font-bold text-white">
                    {Math.round(maxTemp)}°
                  </div>
                  <div className="text-slate-400">
                    {Math.round(minTemp)}°
                  </div>
                </div>
              </div>

              {/* Additional Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center gap-2 text-slate-400">
                  <Wind className="w-4 h-4" />
                  <span>{day.day.maxwind_kph} km/h</span>
                </div>
                
                <div className="flex items-center gap-2 text-slate-400">
                  <Droplets className="w-4 h-4" />
                  <span>{day.day.avghumidity}%</span>
                </div>
                
                <div className="flex items-center gap-2 text-slate-400">
                  <Eye className="w-4 h-4" />
                  <span>{day.day.avgvis_km} km</span>
                </div>
                
                <div className="flex items-center gap-2 text-slate-400">
                  <Gauge className="w-4 h-4" />
                  <span>{day.day.uv} UV</span>
                </div>
              </div>

              {/* Precipitation Bar */}
              {day.day.totalprecip_mm > 0 && (
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                    <span>Precipitation</span>
                    <span>{day.day.totalprecip_mm}mm</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${Math.min((day.day.totalprecip_mm / 20) * 100, 100)}%` 
                      }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Note about extended forecast */}
      <div className="mt-6 p-4 bg-slate-700/50 rounded-lg">
        <div className="text-sm text-slate-400 text-center">
          <strong>Note:</strong> This shows the available forecast data. 
          For a true 10-day forecast, additional weather data sources would be needed.
        </div>
      </div>
    </div>
  );
}
