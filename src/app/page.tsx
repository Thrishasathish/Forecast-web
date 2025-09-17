'use client';

import { useState, useEffect, useCallback } from 'react';
import { WeatherData, WeatherFilters, FavoriteLocation, WeatherAlert } from '@/types/weather';
import { WeatherService } from '@/services/weatherService';
import CurrentWeather from '@/components/CurrentWeather';
import WeatherForecast from '@/components/WeatherForecast';
import HourlyForecast from '@/components/HourlyForecast';
import WeatherFiltersComponent from '@/components/WeatherFiltersComponent';
import AdvancedFilters from '@/components/AdvancedFilters';
import WeatherAlerts from '@/components/WeatherAlerts';
import FavoriteLocations from '@/components/FavoriteLocations';
import ForecastDurationSelector, { ForecastDuration } from '@/components/ForecastDurationSelector';
import WeatherMapLeaflet from '@/components/WeatherMapLeaflet';
import WeatherBackgroundAnimation from '@/components/WeatherBackgroundAnimation';
import WeatherAI from '@/components/WeatherAI';

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<WeatherFilters>({
    unit: 'celsius',
    location: 'London',
    dataSource: 'wttr',
    windSpeed: { min: 0, max: 100, enabled: false },
    humidity: { min: 0, max: 100, enabled: false },
    pressure: { min: 900, max: 1100, enabled: false },
    temperature: { min: -20, max: 50, enabled: false },
    showAlerts: true,
    showMaps: false,
    showHistorical: false
  });
  const [favorites, setFavorites] = useState<FavoriteLocation[]>([]);
  const [alerts, setAlerts] = useState<WeatherAlert[]>([]);
  const [availableSources] = useState(WeatherService.getAvailableSources());
  const [selectedDuration, setSelectedDuration] = useState<ForecastDuration>('today');
  const [isDayTime, setIsDayTime] = useState(true);

  const fetchWeather = useCallback(async (location: string = 'London') => {
    try {
      setLoading(true);
      setError(null);
      
      WeatherService.setDataSource(filters.dataSource);
      
      const weatherData = await WeatherService.getCurrentWeather(location);
      setWeather(weatherData);
      setFilters(prev => ({ ...prev, location }));
      
      if (filters.showAlerts) {
        try {
          const weatherAlerts = await WeatherService.getWeatherAlerts(location);
          setAlerts(weatherAlerts);
        } catch {
          console.log('No weather alerts available');
        }
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch weather data. Please try again.';
      setError(errorMessage);
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [filters.dataSource, filters.showAlerts]);

  const handleLocationSearch = (location: string) => {
    fetchWeather(location);
  };

  const handleFiltersChange = (newFilters: WeatherFilters) => {
    setFilters(newFilters);
  };

  const handleDataSourceChange = (sourceId: string) => {
    setFilters(prev => ({ ...prev, dataSource: sourceId as 'wttr' | 'openweather' | 'weatherapi' }));
    fetchWeather(filters.location);
  };

  const handleToggleFavorite = (locationName: string) => {
    const existingFavorite = favorites.find(fav => fav.name === locationName);
    
    if (existingFavorite) {
      setFavorites(prev => prev.filter(fav => fav.id !== existingFavorite.id));
    } else {
      const newFavorite: FavoriteLocation = {
        id: Date.now().toString(),
        name: locationName,
        country: weather?.location.country || '',
        lat: weather?.location.lat,
        lon: weather?.location.lon,
        addedAt: new Date().toISOString()
      };
      setFavorites(prev => [...prev, newFavorite]);
    }
  };

  const handleRemoveFavorite = (id: string) => {
    setFavorites(prev => prev.filter(fav => fav.id !== id));
  };

  const handleSelectLocation = (locationName: string) => {
    fetchWeather(locationName);
  };

  const handleAddCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const newFavorite: FavoriteLocation = {
            id: Date.now().toString(),
            name: 'Current Location',
            country: 'Unknown',
            lat: latitude,
            lon: longitude,
            addedAt: new Date().toISOString()
          };
          setFavorites(prev => [...prev, newFavorite]);
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const handleDismissAlert = (index: number) => {
    setAlerts(prev => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('weather-favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('weather-favorites', JSON.stringify(favorites));
  }, [favorites]);

  if (loading && !weather) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-slate-300 text-lg">Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-red-400 text-xl font-bold mb-2">Error</h2>
            <p className="text-slate-300 mb-4">{error}</p>
            <button
              onClick={() => fetchWeather()}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!weather) {
    return null;
  }

  return (
    <div className={`min-h-screen relative transition-colors duration-1000 ${
      isDayTime 
        ? 'theme-day' 
        : 'theme-night bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'
    }`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Weather Background Animation */}
      {weather && (
        <WeatherBackgroundAnimation
          weatherCondition={weather.current.condition.text}
          isActive={true}
          localtime={weather.location.localtime}
          onThemeChange={setIsDayTime}
        />
      )}
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className={`text-4xl md:text-6xl font-bold mb-2 transition-colors duration-1000 ${
            isDayTime ? 'text-slate-800' : 'text-white'
          }`}>
            Weather App
          </h1>
          <p className={`text-lg transition-colors duration-1000 ${
            isDayTime ? 'text-slate-600' : 'text-slate-400'
          }`}>
            Get real-time weather information for any location
          </p>
        </div>

        <WeatherFiltersComponent
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onLocationSearch={handleLocationSearch}
          isLoading={loading}
          isDayTime={isDayTime}
        />

        {filters.showAlerts && alerts.length > 0 && (
          <WeatherAlerts
            alerts={alerts}
            onDismiss={handleDismissAlert}
          />
        )}

        <ForecastDurationSelector
          selectedDuration={selectedDuration}
          onDurationChange={setSelectedDuration}
          isDayTime={isDayTime}
        />

        {selectedDuration === 'today' && (
          <div className="space-y-6 mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <CurrentWeather weather={weather} unit={filters.unit} isDayTime={isDayTime} />
              </div>
              <div className="lg:col-span-1">
                <WeatherForecast weather={weather} unit={filters.unit} isDayTime={isDayTime} />
              </div>
            </div>
            
            {weather?.location.lat && weather?.location.lon && (
              <WeatherMapLeaflet
                location={weather.location.name}
                lat={weather.location.lat}
                lon={weather.location.lon}
                weatherData={{
                  temp: weather.current.temp_c,
                  condition: weather.current.condition.text,
                  windSpeed: weather.current.wind_kph,
                  humidity: weather.current.humidity,
                  pressure: weather.current.pressure_mb
                }}
                isDayTime={isDayTime}
              />
            )}
          </div>
        )}

        {selectedDuration === 'hourly' && (
          <div className="w-full mb-8">
            <HourlyForecast weather={weather} unit={filters.unit} />
          </div>
        )}

        {/* Weather AI Insights */}
        <div className="mb-8">
          <WeatherAI 
            weather={weather} 
            location={filters.location} 
            isDayTime={isDayTime} 
          />
        </div>

        <FavoriteLocations
          favorites={favorites}
          onRemoveFavorite={handleRemoveFavorite}
          onSelectLocation={handleSelectLocation}
          onAddCurrentLocation={handleAddCurrentLocation}
          isDayTime={isDayTime}
        />

        <AdvancedFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          availableSources={availableSources}
          onDataSourceChange={handleDataSourceChange}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          isDayTime={isDayTime}
        />
      </div>
    </div>
  );
}