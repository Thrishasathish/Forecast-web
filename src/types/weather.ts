export interface WeatherData {
  location: {
    name: string;
    country: string;
    region?: string;
    localtime: string;
    lat?: number;
    lon?: number;
  };
  current: {
    temp_c: number;
    temp_f: number;
    condition: {
      text: string;
      icon: string;
      code?: number;
    };
    wind_kph: number;
    wind_mph: number;
    wind_dir: string;
    humidity: number;
    feelslike_c: number;
    feelslike_f: number;
    uv: number;
    pressure_mb: number;
    pressure_in: number;
    vis_km: number;
    vis_miles: number;
    cloud: number;
    dewpoint_c: number;
    dewpoint_f: number;
  };
  forecast: {
    forecastday: Array<{
      date: string;
      day: {
        maxtemp_c: number;
        maxtemp_f: number;
        mintemp_c: number;
        mintemp_f: number;
        condition: {
          text: string;
          icon: string;
          code?: number;
        };
        maxwind_kph: number;
        maxwind_mph: number;
        totalprecip_mm: number;
        totalprecip_in: number;
        avgvis_km: number;
        avgvis_miles: number;
        avghumidity: number;
        daily_chance_of_rain: number;
        daily_chance_of_snow: number;
        uv: number;
      };
      hour: Array<{
        time: string;
        temp_c: number;
        temp_f: number;
        condition: {
          text: string;
          icon: string;
          code?: number;
        };
        wind_kph: number;
        wind_mph: number;
        wind_dir: string;
        humidity: number;
        pressure_mb: number;
        pressure_in: number;
        vis_km: number;
        vis_miles: number;
        chance_of_rain: number;
        chance_of_snow: number;
      }>;
    }>;
  };
  alerts?: Array<{
    headline: string;
    msgtype: string;
    severity: string;
    urgency: string;
    areas: string;
    category: string;
    certainty: string;
    event: string;
    note: string;
    effective: string;
    expires: string;
    desc: string;
    instruction: string;
  }>;
}

export interface WeatherFilters {
  unit: 'celsius' | 'fahrenheit';
  location: string;
  dataSource: 'wttr' | 'openweather' | 'weatherapi';
  windSpeed: {
    min: number;
    max: number;
    enabled: boolean;
  };
  humidity: {
    min: number;
    max: number;
    enabled: boolean;
  };
  pressure: {
    min: number;
    max: number;
    enabled: boolean;
  };
  temperature: {
    min: number;
    max: number;
    enabled: boolean;
  };
  showAlerts: boolean;
  showMaps: boolean;
  showHistorical: boolean;
}

export interface WeatherSource {
  name: string;
  id: string;
  description: string;
  requiresApiKey: boolean;
  free: boolean;
}

export interface FavoriteLocation {
  id: string;
  name: string;
  country: string;
  lat?: number;
  lon?: number;
  addedAt: string;
}

export interface WeatherAlert {
  headline: string;
  msgtype: string;
  severity: string;
  urgency: string;
  areas: string;
  category: string;
  certainty: string;
  event: string;
  note: string;
  effective: string;
  expires: string;
  desc: string;
  instruction: string;
}