import axios from 'axios';
import { WeatherData, WeatherSource } from '@/types/weather';

// Multiple weather API sources
const WEATHER_SOURCES: WeatherSource[] = [
  {
    name: 'wttr.in',
    id: 'wttr',
    description: 'Free weather service with no API key required',
    requiresApiKey: false,
    free: true
  },
  {
    name: 'OpenWeatherMap',
    id: 'openweather',
    description: 'Professional weather data with free tier',
    requiresApiKey: true,
    free: true
  },
  {
    name: 'WeatherAPI',
    id: 'weatherapi',
    description: 'Comprehensive weather data with free tier',
    requiresApiKey: true,
    free: true
  }
];

export class WeatherService {
  private static currentSource: string = 'wttr';

  static getAvailableSources(): WeatherSource[] {
    return WEATHER_SOURCES;
  }

  static setDataSource(sourceId: string) {
    this.currentSource = sourceId;
  }

  static async getCurrentWeather(location: string = 'London'): Promise<WeatherData> {
    switch (this.currentSource) {
      case 'wttr':
        return this.getWttrWeather(location);
      case 'openweather':
        return this.getOpenWeatherData(location);
      case 'weatherapi':
        return this.getWeatherApiData(location);
      default:
        return this.getWttrWeather(location);
    }
  }

  private static async getWttrWeather(location: string): Promise<WeatherData> {
    try {
      const response = await axios.get(`https://wttr.in/${location}?format=j1`);
      const data = response.data;
      
      return {
        location: {
          name: data.nearest_area[0].areaName[0].value,
          country: data.nearest_area[0].country[0].value,
          region: data.nearest_area[0].region[0].value,
          localtime: data.current_condition[0].localObsDateTime,
          lat: parseFloat(data.nearest_area[0].latitude),
          lon: parseFloat(data.nearest_area[0].longitude)
        },
        current: {
          temp_c: parseFloat(data.current_condition[0].temp_C),
          temp_f: parseFloat(data.current_condition[0].temp_F),
          condition: {
            text: data.current_condition[0].weatherDesc[0].value,
            icon: data.current_condition[0].weatherIconUrl[0].value,
            code: parseInt(data.current_condition[0].weatherCode)
          },
          wind_kph: parseFloat(data.current_condition[0].windspeedKmph),
          wind_mph: parseFloat(data.current_condition[0].windspeedMiles),
          wind_dir: data.current_condition[0].winddir16Point,
          humidity: parseFloat(data.current_condition[0].humidity),
          feelslike_c: parseFloat(data.current_condition[0].FeelsLikeC),
          feelslike_f: parseFloat(data.current_condition[0].FeelsLikeF),
          uv: parseFloat(data.current_condition[0].uvIndex),
          pressure_mb: parseFloat(data.current_condition[0].pressure),
          pressure_in: parseFloat(data.current_condition[0].pressureInches),
          vis_km: parseFloat(data.current_condition[0].visibility),
          vis_miles: parseFloat(data.current_condition[0].visibilityMiles),
          cloud: parseFloat(data.current_condition[0].cloudcover),
          dewpoint_c: parseFloat(data.current_condition[0].DewPointC),
          dewpoint_f: parseFloat(data.current_condition[0].DewPointF)
        },
        forecast: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          forecastday: data.weather.slice(0, 5).map((day: any) => ({
            date: day.date,
            day: {
              maxtemp_c: parseFloat(day.maxtempC),
              maxtemp_f: parseFloat(day.maxtempF),
              mintemp_c: parseFloat(day.mintempC),
              mintemp_f: parseFloat(day.mintempF),
              condition: {
                text: day.hourly[0].weatherDesc[0].value,
                icon: day.hourly[0].weatherIconUrl[0].value,
                code: parseInt(day.hourly[0].weatherCode)
              },
              maxwind_kph: parseFloat(day.maxwindKmph),
              maxwind_mph: parseFloat(day.maxwindMiles),
              totalprecip_mm: parseFloat(day.totalprecipMM),
              totalprecip_in: parseFloat(day.totalprecipInches),
              avgvis_km: parseFloat(day.avgvisKM),
              avgvis_miles: parseFloat(day.avgvisMiles),
              avghumidity: parseFloat(day.avghumidity),
              daily_chance_of_rain: parseFloat(day.daily_chance_of_rain),
              daily_chance_of_snow: parseFloat(day.daily_chance_of_snow),
              uv: parseFloat(day.uv)
            },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            hour: (day.hourly || []).slice(0, 8).map((hour: any) => ({
              time: hour.time || '00:00',
              temp_c: parseFloat(hour.tempC) || 0,
              temp_f: parseFloat(hour.tempF) || 0,
              condition: {
                text: hour.weatherDesc?.[0]?.value || 'Unknown',
                icon: hour.weatherIconUrl?.[0]?.value || '',
                code: parseInt(hour.weatherCode)
              },
              wind_kph: parseFloat(hour.windspeedKmph) || 0,
              wind_mph: parseFloat(hour.windspeedMiles) || 0,
              wind_dir: hour.winddir16Point || 'N',
              humidity: parseFloat(hour.humidity) || 0,
              pressure_mb: parseFloat(hour.pressure) || 0,
              pressure_in: parseFloat(hour.pressureInches) || 0,
              vis_km: parseFloat(hour.visibility) || 0,
              vis_miles: parseFloat(hour.visibilityMiles) || 0,
              chance_of_rain: parseFloat(hour.chanceofrain) || 0,
              chance_of_snow: parseFloat(hour.chanceofsnow) || 0
            }))
          }))
        }
      };
    } catch (error) {
      console.error('Error fetching wttr.in weather data:', error);
      throw new Error('Failed to fetch weather data from wttr.in');
    }
  }

  private static async getOpenWeatherData(location: string): Promise<WeatherData> {
    // This would require an API key - for now, fallback to wttr.in
    console.log('OpenWeatherMap integration would require API key');
    return this.getWttrWeather(location);
  }

  private static async getWeatherApiData(location: string): Promise<WeatherData> {
    // This would require an API key - for now, fallback to wttr.in
    console.log('WeatherAPI integration would require API key');
    return this.getWttrWeather(location);
  }

  static async searchLocation(query: string): Promise<Array<{name: string, country: string, lat?: number, lon?: number}>> {
    try {
      const response = await axios.get(`https://wttr.in/${query}?format=j1`);
      const data = response.data;
      
      return [{
        name: data.nearest_area[0].areaName[0].value,
        country: data.nearest_area[0].country[0].value,
        lat: parseFloat(data.nearest_area[0].latitude),
        lon: parseFloat(data.nearest_area[0].longitude)
      }];
    } catch (error) {
      console.error('Error searching location:', error);
      return [];
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  static async getWeatherAlerts(_location: string): Promise<any[]> {
    try {
      // This would integrate with weather alert services
      // For now, return empty array
      return [];
    } catch (error) {
      console.error('Error fetching weather alerts:', error);
      return [];
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  static async getHistoricalWeather(_location: string, _date: string): Promise<any> {
    try {
      // This would integrate with historical weather data services
      // For now, return null
      return null;
    } catch (error) {
      console.error('Error fetching historical weather:', error);
      return null;
    }
  }
}
