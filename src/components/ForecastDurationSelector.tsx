'use client';

import { Sun, Clock } from 'lucide-react';

export type ForecastDuration = 'today' | 'hourly';

interface ForecastDurationSelectorProps {
  selectedDuration: ForecastDuration;
  onDurationChange: (duration: ForecastDuration) => void;
  isDayTime?: boolean;
}

const forecastOptions = [
  {
    id: 'today' as ForecastDuration,
    label: 'Today',
    icon: Sun,
    description: 'Current conditions and today\'s forecast'
  },
  {
    id: 'hourly' as ForecastDuration,
    label: 'Hourly',
    icon: Clock,
    description: '24-hour detailed forecast'
  }
];

export default function ForecastDurationSelector({ 
  selectedDuration, 
  onDurationChange,
  isDayTime = true
}: ForecastDurationSelectorProps) {
  return (
    <div className={`backdrop-blur-sm rounded-2xl p-6 shadow-xl mb-6 transition-colors duration-1000 ${
      isDayTime 
        ? 'bg-white/80 border border-slate-200' 
        : 'bg-slate-800/80'
    }`}>
      <h3 className={`text-xl font-bold mb-4 transition-colors duration-1000 ${
        isDayTime ? 'text-slate-800' : 'text-white'
      }`}>
        Forecast Duration
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {forecastOptions.map((option) => {
          const IconComponent = option.icon;
          const isSelected = selectedDuration === option.id;
          
          return (
            <button
              key={option.id}
              onClick={() => onDurationChange(option.id)}
              className={`flex flex-col items-center gap-2 p-4 rounded-lg transition-all duration-200 ${
                isSelected
                  ? isDayTime
                    ? 'bg-blue-100 border-2 border-blue-500 shadow-lg'
                    : 'bg-slate-700/80 border-2 border-blue-500 shadow-lg'
                  : isDayTime
                    ? 'bg-slate-100/60 hover:bg-slate-200/80 border-2 border-transparent'
                    : 'bg-slate-700/40 hover:bg-slate-700/60 border-2 border-transparent'
              }`}
            >
              <div className={`p-2 rounded-lg ${
                isSelected 
                  ? 'bg-blue-500/20 text-blue-400' 
                  : isDayTime
                    ? 'bg-slate-300/50 text-slate-600'
                    : 'bg-slate-600/50 text-slate-400'
              }`}>
                <IconComponent className="w-5 h-5" />
              </div>
              
              <div className="text-center">
                <div className={`font-medium text-sm ${
                  isSelected 
                    ? isDayTime 
                      ? 'text-slate-800' 
                      : 'text-white'
                    : isDayTime
                      ? 'text-slate-700'
                      : 'text-slate-300'
                }`}>
                  {option.label}
                </div>
              </div>
              
              {isSelected && (
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
