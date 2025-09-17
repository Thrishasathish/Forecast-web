'use client';

import { WeatherData } from '@/types/weather';

interface WeatherForecastProps {
  weather: WeatherData;
  unit: 'celsius' | 'fahrenheit';
  isDayTime?: boolean;
}

export default function WeatherForecast({ weather, unit, isDayTime = true }: WeatherForecastProps) {
  const formatDay = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className={`backdrop-blur-sm rounded-2xl p-6 shadow-xl transition-colors duration-1000 ${
      isDayTime 
        ? 'bg-white/80 border border-slate-200' 
        : 'bg-slate-800/80'
    }`}>
      <h3 className={`text-xl font-bold mb-6 transition-colors duration-1000 ${
        isDayTime ? 'text-slate-800' : 'text-white'
      }`}>5-Day Forecast</h3>
      <div className="space-y-4">
        {weather.forecast.forecastday.map((day, index) => {
          const maxTemp = unit === 'celsius' ? day.day.maxtemp_c : day.day.maxtemp_f;
          const minTemp = unit === 'celsius' ? day.day.mintemp_c : day.day.mintemp_f;
          
          return (
            <div
              key={day.date}
              className={`flex items-center justify-between p-4 rounded-lg transition-all duration-200 ${
                index === 0 
                  ? isDayTime
                    ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-l-4 border-yellow-500'
                    : 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-l-4 border-yellow-500'
                  : isDayTime
                    ? 'bg-slate-100/60 hover:bg-slate-200/80'
                    : 'bg-slate-700/50 hover:bg-slate-700/70'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`font-medium min-w-[60px] transition-colors duration-1000 ${
                  isDayTime ? 'text-slate-600' : 'text-slate-300'
                }`}>
                  {index === 0 ? 'Today' : formatDay(day.date)}
                </div>
                {day.day.condition.icon ? (
                  <img
                    src={day.day.condition.icon}
                    alt={day.day.condition.text}
                    className="w-10 h-10"
                  />
                ) : (
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-1000 ${
                    isDayTime ? 'bg-slate-200' : 'bg-slate-600'
                  }`}>
                    <span className="text-lg">🌤️</span>
                  </div>
                )}
                <div className={`text-sm max-w-[120px] truncate transition-colors duration-1000 ${
                  isDayTime ? 'text-slate-600' : 'text-slate-300'
                }`}>
                  {day.day.condition.text}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className={`font-bold transition-colors duration-1000 ${
                  isDayTime ? 'text-slate-800' : 'text-white'
                }`}>
                  {Math.round(maxTemp)}°
                </div>
                <div className={`transition-colors duration-1000 ${
                  isDayTime ? 'text-slate-500' : 'text-slate-400'
                }`}>
                  {Math.round(minTemp)}°
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
