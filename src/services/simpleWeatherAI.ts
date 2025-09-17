import { WeatherData } from '@/types/weather';

export interface WeatherInsight {
  summary: string;
  recommendations: string[];
  clothing: string;
  activities: string[];
  health: string;
}

class SimpleWeatherAI {
  private generateWeatherSummary(weatherData: WeatherData, location: string): string {
    const temp = weatherData.current.temp_c;
    const condition = weatherData.current.condition.text;
    const humidity = weatherData.current.humidity;
    const windSpeed = weatherData.current.wind_kph;
    const feelsLike = weatherData.current.feelslike_c;
    const uv = weatherData.current.uv;

    let summary = `In ${location}, it's currently ${temp}°C with ${condition.toLowerCase()}. `;
    
    if (feelsLike !== temp) {
      summary += `It feels like ${feelsLike}°C. `;
    }
    
    summary += `Humidity is at ${humidity}% and wind speed is ${windSpeed} km/h.`;
    
    if (uv > 0) {
      summary += ` UV index is ${uv}.`;
    }

    return summary;
  }

  private generateRecommendations(weatherData: WeatherData): string[] {
    const temp = weatherData.current.temp_c;
    const humidity = weatherData.current.humidity;
    const windSpeed = weatherData.current.wind_kph;
    const uv = weatherData.current.uv;
    const condition = weatherData.current.condition.text.toLowerCase();

    const recommendations: string[] = [];

    // Temperature-based recommendations
    if (temp < 0) {
      recommendations.push('Extreme cold - avoid prolonged outdoor exposure');
      recommendations.push('Wear multiple layers and protect extremities');
    } else if (temp < 10) {
      recommendations.push('Cold weather - dress warmly');
      recommendations.push('Consider hot beverages to stay warm');
    } else if (temp > 30) {
      recommendations.push('Hot weather - stay hydrated');
      recommendations.push('Seek air conditioning or shade');
    } else if (temp > 25) {
      recommendations.push('Warm weather - wear light clothing');
      recommendations.push('Stay hydrated throughout the day');
    }

    // Humidity-based recommendations
    if (humidity > 80) {
      recommendations.push('High humidity - expect muggy conditions');
      recommendations.push('Consider indoor activities');
    } else if (humidity < 30) {
      recommendations.push('Low humidity - use moisturizer');
      recommendations.push('Stay hydrated to prevent dry skin');
    }

    // Wind-based recommendations
    if (windSpeed > 40) {
      recommendations.push('Strong winds - secure loose objects');
      recommendations.push('Be cautious when driving');
    } else if (windSpeed > 20) {
      recommendations.push('Moderate winds - hold onto hats and papers');
    }

    // UV-based recommendations
    if (uv > 6) {
      recommendations.push('High UV index - apply sunscreen');
      recommendations.push('Wear sunglasses and a hat');
    } else if (uv > 3) {
      recommendations.push('Moderate UV - some sun protection recommended');
    }

    // Weather condition recommendations
    if (condition.includes('rain')) {
      recommendations.push('Rain expected - carry an umbrella');
      recommendations.push('Be careful on wet surfaces');
    } else if (condition.includes('snow')) {
      recommendations.push('Snow conditions - drive carefully');
      recommendations.push('Wear appropriate winter footwear');
    } else if (condition.includes('fog')) {
      recommendations.push('Foggy conditions - reduce driving speed');
      recommendations.push('Use headlights and be extra cautious');
    }

    return recommendations;
  }

  private generateClothingAdvice(weatherData: WeatherData): string {
    const temp = weatherData.current.temp_c;
    const condition = weatherData.current.condition.text.toLowerCase();
    const windSpeed = weatherData.current.wind_kph;
    const humidity = weatherData.current.humidity;

    let clothing = '';

    // Base temperature clothing
    if (temp < -10) {
      clothing = 'Heavy winter coat, thermal layers, gloves, hat, scarf, and insulated boots';
    } else if (temp < 0) {
      clothing = 'Winter coat, warm layers, gloves, hat, and warm boots';
    } else if (temp < 10) {
      clothing = 'Warm jacket, long pants, closed shoes, and light gloves';
    } else if (temp < 20) {
      clothing = 'Light jacket or sweater with long pants and comfortable shoes';
    } else if (temp < 25) {
      clothing = 'T-shirt with light jacket or long sleeves and pants';
    } else if (temp < 30) {
      clothing = 'T-shirt and shorts or light dress with comfortable shoes';
    } else {
      clothing = 'Light, breathable clothing, shorts, and sandals or light shoes';
    }

    // Weather-specific adjustments
    if (condition.includes('rain')) {
      clothing += '. Add waterproof jacket and umbrella';
    } else if (condition.includes('snow')) {
      clothing += '. Add waterproof outer layer and snow boots';
    } else if (condition.includes('sunny') && temp > 20) {
      clothing += '. Add sun hat and sunglasses';
    }

    // Wind adjustments
    if (windSpeed > 20) {
      clothing += '. Consider wind-resistant outer layer';
    }

    // Humidity adjustments
    if (humidity > 80 && temp > 20) {
      clothing += '. Choose breathable, moisture-wicking fabrics';
    }

    return clothing;
  }

  private generateActivitySuggestions(weatherData: WeatherData): string[] {
    const temp = weatherData.current.temp_c;
    const condition = weatherData.current.condition.text.toLowerCase();
    const windSpeed = weatherData.current.wind_kph;
    const humidity = weatherData.current.humidity;

    const activities: string[] = [];

    // Temperature-based activities
    if (temp < 0) {
      activities.push('Winter sports', 'Ice skating', 'Hot chocolate indoors', 'Winter photography');
    } else if (temp < 10) {
      activities.push('Indoor activities', 'Museum visits', 'Coffee shops', 'Reading by the fire');
    } else if (temp < 20) {
      activities.push('Walking', 'Light outdoor activities', 'Picnics', 'Photography');
    } else if (temp < 30) {
      activities.push('Outdoor sports', 'Hiking', 'Beach activities', 'Gardening');
    } else {
      activities.push('Swimming', 'Water activities', 'Early morning exercise', 'Indoor air-conditioned activities');
    }

    // Weather condition activities
    if (condition.includes('sunny') || condition.includes('clear')) {
      activities.push('Sunbathing', 'Outdoor dining', 'Hiking', 'Beach time', 'Outdoor photography');
    } else if (condition.includes('rain')) {
      activities.push('Indoor movies', 'Cooking', 'Reading', 'Board games', 'Museum visits');
    } else if (condition.includes('snow')) {
      activities.push('Skiing', 'Snowboarding', 'Snowball fights', 'Winter hiking');
    } else if (condition.includes('cloudy')) {
      activities.push('Walking', 'Outdoor photography', 'Light outdoor activities');
    }

    // Wind-based activities
    if (windSpeed > 30) {
      activities.push('Indoor activities', 'Wind watching', 'Kite flying (if safe)');
    } else if (windSpeed > 15) {
      activities.push('Wind-based activities', 'Sailing', 'Kite flying');
    }

    // Humidity-based activities
    if (humidity > 80) {
      activities.push('Indoor activities', 'Swimming', 'Air-conditioned spaces');
    }

    return [...new Set(activities)]; // Remove duplicates
  }

  private generateHealthTips(weatherData: WeatherData): string {
    const temp = weatherData.current.temp_c;
    const humidity = weatherData.current.humidity;
    const windSpeed = weatherData.current.wind_kph;
    const uv = weatherData.current.uv;
    const condition = weatherData.current.condition.text.toLowerCase();

    let healthTips = '';

    // Temperature health tips
    if (temp > 30) {
      healthTips += 'High temperature - drink plenty of water, avoid prolonged sun exposure, and seek shade. ';
    } else if (temp < 5) {
      healthTips += 'Cold weather - protect against hypothermia, dress in layers, and limit outdoor time. ';
    }

    // UV health tips
    if (uv > 6) {
      healthTips += 'High UV exposure - apply sunscreen (SPF 30+), wear protective clothing, and avoid sun between 10 AM-4 PM. ';
    } else if (uv > 3) {
      healthTips += 'Moderate UV - some sun protection recommended. ';
    }

    // Humidity health tips
    if (humidity > 80) {
      healthTips += 'High humidity may affect breathing - take breaks in air-conditioned areas. ';
    } else if (humidity < 30) {
      healthTips += 'Low humidity - use moisturizer and stay hydrated to prevent dry skin. ';
    }

    // Wind health tips
    if (windSpeed > 40) {
      healthTips += 'Strong winds - be cautious outdoors, protect eyes from debris. ';
    }

    // Weather condition health tips
    if (condition.includes('rain')) {
      healthTips += 'Wet conditions - be careful on slippery surfaces. ';
    } else if (condition.includes('fog')) {
      healthTips += 'Foggy conditions - reduce outdoor activities, be extra cautious when driving. ';
    }

    return healthTips || 'Weather conditions are generally safe for outdoor activities.';
  }

  async generateWeatherInsights(weatherData: WeatherData, location: string): Promise<WeatherInsight> {
    // Simulate async processing
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      summary: this.generateWeatherSummary(weatherData, location),
      recommendations: this.generateRecommendations(weatherData),
      clothing: this.generateClothingAdvice(weatherData),
      activities: this.generateActivitySuggestions(weatherData),
      health: this.generateHealthTips(weatherData)
    };
  }

  async generateWeatherSummaryAsync(weatherData: WeatherData, location: string): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return this.generateWeatherSummary(weatherData, location);
  }

  async generateWeatherAdvice(weatherData: WeatherData, location: string, question: string): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 300));

    const temp = weatherData.current.temp_c;
    const condition = weatherData.current.condition.text;
    const humidity = weatherData.current.humidity;
    const windSpeed = weatherData.current.wind_kph;

    const lowerQuestion = question.toLowerCase();

    if (lowerQuestion.includes('clothing') || lowerQuestion.includes('wear')) {
      return this.generateClothingAdvice(weatherData);
    }

    if (lowerQuestion.includes('activity') || lowerQuestion.includes('do')) {
      const activities = this.generateActivitySuggestions(weatherData);
      return `Based on the current weather (${temp}°C, ${condition}), here are some great activities: ${activities.slice(0, 3).join(', ')}.`;
    }

    if (lowerQuestion.includes('health') || lowerQuestion.includes('safe')) {
      return this.generateHealthTips(weatherData);
    }

    if (lowerQuestion.includes('rain') || lowerQuestion.includes('precipitation')) {
      if (condition.toLowerCase().includes('rain')) {
        return 'Yes, rain is expected. Make sure to carry an umbrella and wear waterproof clothing.';
      } else {
        return 'No rain is currently expected, but weather can change quickly.';
      }
    }

    if (lowerQuestion.includes('wind')) {
      if (windSpeed > 30) {
        return `Yes, it's quite windy at ${windSpeed} km/h. Be cautious outdoors and secure loose objects.`;
      } else if (windSpeed > 15) {
        return `There's moderate wind at ${windSpeed} km/h. It should be pleasant for outdoor activities.`;
      } else {
        return `It's quite calm with only ${windSpeed} km/h wind speed.`;
      }
    }

    if (lowerQuestion.includes('temperature') || lowerQuestion.includes('hot') || lowerQuestion.includes('cold')) {
      if (temp > 25) {
        return `It's quite warm at ${temp}°C. Stay hydrated and seek shade if spending time outdoors.`;
      } else if (temp < 10) {
        return `It's chilly at ${temp}°C. Make sure to dress warmly and consider indoor activities.`;
      } else {
        return `The temperature is pleasant at ${temp}°C, great for outdoor activities.`;
      }
    }

    // Default response
    return `Based on the current weather in ${location} (${temp}°C, ${condition}, ${humidity}% humidity), I'd recommend checking the detailed insights above for specific recommendations.`;
  }
}

export const simpleWeatherAI = new SimpleWeatherAI();
