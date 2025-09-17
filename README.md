# 🌤️ Weather App

A modern, responsive weather application built with Next.js 15, TypeScript, and Tailwind CSS. Features real-time weather data, interactive maps, adaptive theming, **AI-powered weather insights**, and a beautiful user interface that adapts to day/night cycles.


## ✨ Features

### 🌟 Core Features
- **Real-time Weather Data** - Current conditions, hourly forecasts, and extended forecasts
- **Interactive Weather Map** - Leaflet-powered map with location markers and weather overlays
- **Adaptive Theming** - Automatic day/night theme switching based on local time
- **Location Search** - Smart search with suggestions for popular cities worldwide
- **Favorite Locations** - Save and quickly access your favorite places
- **Advanced Filters** - Customize weather data display and data sources
- **Weather Alerts** - Real-time weather warnings and notifications
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices

### 🤖 AI-Powered Features
- **Smart Weather Insights** - AI-generated weather summaries and recommendations
- **Intelligent Recommendations** - Personalized suggestions based on current conditions
- **Clothing Advice** - What to wear based on temperature, humidity, and weather conditions
- **Activity Suggestions** - Weather-appropriate activities and recommendations
- **Health Tips** - Safety advice based on UV index, temperature, and other factors
- **Interactive AI Chat** - Ask questions about weather conditions and get intelligent responses
- **No API Keys Required** - All AI processing happens client-side without external dependencies

### 🎨 UI/UX Features
- **Dynamic Backgrounds** - Weather-based animated backgrounds with particles
- **Smooth Animations** - CSS transitions and keyframe animations
- **Modern Design** - Clean, minimalist interface with glassmorphism effects
- **Accessibility** - Keyboard navigation and screen reader support
- **Progressive Enhancement** - Works without JavaScript for basic functionality

## 🛠️ Tech Stack

### Frontend Framework
- **Next.js 15.5.3** - React framework with App Router
- **React 19.1.0** - UI library with latest features
- **TypeScript 5** - Type-safe JavaScript

### Styling & UI
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React** - Beautiful, customizable icons
- **CSS Animations** - Custom keyframe animations for weather effects

### Maps & Visualization
- **Leaflet 1.9.4** - Interactive maps
- **React Leaflet 5.0.0** - React components for Leaflet
- **OpenStreetMap** - Free, open-source map tiles

### Data & APIs
- **Axios 1.12.2** - HTTP client for API requests
- **wttr.in API** - Primary weather data source (free, no API key required)
- **OpenWeatherMap** - Secondary weather data source (requires API key)
- **WeatherAPI** - Tertiary weather data source (requires API key)

### AI & Intelligence
- **Custom AI Engine** - Rule-based intelligent weather analysis
- **Client-Side Processing** - No external AI API dependencies
- **TypeScript Integration** - Fully typed AI interfaces and responses
- **Performance Optimized** - Lightweight and fast AI processing

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing
- **TypeScript** - Static type checking

## 📁 Project Structure

```
weather-app/
├── public/                     # Static assets
│   ├── *.svg                  # Icon files
│   └── favicon.ico            # App favicon
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── globals.css        # Global styles and CSS variables
│   │   ├── layout.tsx         # Root layout component
│   │   └── page.tsx           # Main application page
│   ├── components/            # React components
│   │   ├── AdvancedFilters.tsx        # Advanced weather filters
│   │   ├── CurrentWeather.tsx         # Current weather display
│   │   ├── FavoriteLocations.tsx     # Favorite locations management
│   │   ├── ForecastDurationSelector.tsx # Forecast duration selector
│   │   ├── HourlyForecast.tsx        # Hourly weather forecast
│   │   ├── TenDayForecast.tsx        # Extended forecast (removed)
│   │   ├── WeatherAI.tsx             # AI-powered weather insights
│   │   ├── WeatherAlerts.tsx         # Weather alerts display
│   │   ├── WeatherBackgroundAnimation.tsx # Dynamic background effects
│   │   ├── WeatherFiltersComponent.tsx   # Basic weather filters
│   │   ├── WeatherForecast.tsx       # Weather forecast container
│   │   ├── WeatherMap.tsx            # Weather map component
│   │   ├── WeatherMapLeaflet.tsx     # Interactive Leaflet map
│   │   └── WeatherRadar.tsx          # Weather radar (removed)
│   ├── services/              # API services
│   │   ├── simpleWeatherAI.ts # AI weather analysis service
│   │   └── weatherService.ts  # Weather data service layer
│   └── types/                 # TypeScript type definitions
│       └── weather.ts         # Weather data interfaces
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── next.config.ts             # Next.js configuration
└── README.md                  # Project documentation
```

## 🧩 Component Architecture

### Core Components

#### 1. **WeatherBackgroundAnimation** (`src/components/WeatherBackgroundAnimation.tsx`)
- **Purpose**: Dynamic background effects based on weather conditions and time
- **Features**:
  - Day/night theme detection
  - Weather-based particle animations
  - Star field for night mode
  - Smooth theme transitions
- **Props**: `weather`, `localtime`, `onThemeChange`

#### 2. **CurrentWeather** (`src/components/CurrentWeather.tsx`)
- **Purpose**: Display current weather conditions
- **Features**:
  - Temperature display with unit conversion
  - Weather condition icons and descriptions
  - Detailed weather metrics (humidity, wind, pressure, UV index)
  - Adaptive theming
- **Props**: `weather`, `unit`, `isDayTime`

#### 3. **WeatherForecast** (`src/components/WeatherForecast.tsx`)
- **Purpose**: Container for different forecast types
- **Features**:
  - Conditional rendering based on selected duration
  - Today and hourly forecast support
  - Responsive layout
- **Props**: `weather`, `unit`, `selectedDuration`, `isDayTime`

#### 4. **WeatherMapLeaflet** (`src/components/WeatherMapLeaflet.tsx`)
- **Purpose**: Interactive weather map with Leaflet
- **Features**:
  - Interactive map with zoom and pan
  - Custom location markers
  - Map type switching (satellite, street, terrain)
  - Weather overlays
  - Map information display
- **Props**: `weather`, `isDayTime`

#### 5. **WeatherFiltersComponent** (`src/components/WeatherFiltersComponent.tsx`)
- **Purpose**: Basic weather filters and search
- **Features**:
  - Location search with suggestions
  - Temperature unit toggle
  - Search suggestions dropdown
  - Popular cities list
- **Props**: `filters`, `onFiltersChange`, `onLocationSearch`, `isLoading`, `isDayTime`

#### 6. **AdvancedFilters** (`src/components/AdvancedFilters.tsx`)
- **Purpose**: Advanced weather data filtering
- **Features**:
  - Data source selection
  - Temperature range filtering
  - Wind speed filtering
  - Humidity and pressure filtering
  - Alert and map toggles
- **Props**: `filters`, `onFiltersChange`, `isDayTime`

#### 7. **FavoriteLocations** (`src/components/FavoriteLocations.tsx`)
- **Purpose**: Manage favorite locations
- **Features**:
  - Add/remove favorite locations
  - Quick location selection
  - Local storage persistence
  - Location management
- **Props**: `favorites`, `onRemoveFavorite`, `onSelectLocation`, `isDayTime`

#### 8. **ForecastDurationSelector** (`src/components/ForecastDurationSelector.tsx`)
- **Purpose**: Select forecast duration
- **Features**:
  - Today and hourly forecast options
  - Responsive grid layout
  - Icon-based selection
- **Props**: `selectedDuration`, `onDurationChange`, `isDayTime`

### Utility Components

#### 9. **WeatherAlerts** (`src/components/WeatherAlerts.tsx`)
- **Purpose**: Display weather alerts and warnings
- **Features**:
  - Alert severity indicators
  - Alert details and instructions
  - Dismissible alerts
- **Props**: `alerts`, `isDayTime`

#### 10. **HourlyForecast** (`src/components/HourlyForecast.tsx`)
- **Purpose**: Display hourly weather forecast
- **Features**:
  - 24-hour forecast timeline
  - Temperature and condition display
  - Interactive time selection
- **Props**: `weather`, `unit`, `isDayTime`

#### 11. **WeatherAI** (`src/components/WeatherAI.tsx`)
- **Purpose**: AI-powered weather insights and recommendations
- **Features**:
  - Smart weather summaries
  - Intelligent recommendations based on conditions
  - Clothing advice and activity suggestions
  - Health and safety tips
  - Interactive AI chat interface
  - Loading states and error handling
- **Props**: `weather`, `location`, `isDayTime`

## 🔌 API Integration

### Primary Weather API: wttr.in

**Endpoint**: `https://wttr.in/{location}?format=j1`

**Features**:
- ✅ Free to use (no API key required)
- ✅ Global weather coverage
- ✅ Current conditions and forecasts
- ✅ Multiple data formats (JSON, XML, plain text)
- ✅ Location search and geocoding

**Data Structure**:
```typescript
{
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
    condition: { text: string; icon: string; code?: number };
    wind_kph: number;
    wind_mph: number;
    humidity: number;
    pressure_mb: number;
    // ... more weather data
  };
  forecast: {
    forecastday: Array<{
      date: string;
      day: { /* daily weather data */ };
      hour: Array<{ /* hourly weather data */ }>;
    }>;
  };
}
```

### Secondary APIs (Planned Integration)

#### OpenWeatherMap
- **Endpoint**: `https://api.openweathermap.org/data/2.5/weather`
- **Features**: Professional weather data, historical data, air quality
- **Requirements**: API key (free tier available)

#### WeatherAPI
- **Endpoint**: `https://api.weatherapi.com/v1/current.json`
- **Features**: Comprehensive weather data, astronomy data, sports weather
- **Requirements**: API key (free tier available)

## 🤖 AI Service Integration

### SimpleWeatherAI Service

The app includes a custom AI service that provides intelligent weather analysis without requiring external API keys:

**File**: `src/services/simpleWeatherAI.ts`

**Features**:
- **Rule-Based Intelligence** - Analyzes weather data using sophisticated rules
- **Context-Aware Recommendations** - Considers temperature, humidity, wind, UV index, and conditions
- **Natural Language Processing** - Responds to user questions about weather
- **TypeScript Integration** - Fully typed interfaces and responses
- **Performance Optimized** - Client-side processing with minimal overhead

**AI Capabilities**:

#### Weather Analysis
```typescript
interface WeatherInsight {
  summary: string;           // AI-generated weather summary
  recommendations: string[]; // Personalized recommendations
  clothing: string;          // What to wear advice
  activities: string[];      // Suggested activities
  health: string;           // Health and safety tips
}
```

#### Smart Recommendations
- **Temperature-based**: Clothing and activity suggestions based on current temperature
- **Weather condition-aware**: Rain, snow, sun, fog-specific advice
- **Health-focused**: UV protection, humidity considerations, wind safety
- **Activity suggestions**: Weather-appropriate outdoor and indoor activities

#### Interactive Chat
- **Natural language queries**: Ask questions about weather conditions
- **Context-aware responses**: Answers based on current weather data
- **Multiple question types**: Clothing, activities, health, general weather questions

**Usage Example**:
```typescript
// Generate comprehensive weather insights
const insights = await simpleWeatherAI.generateWeatherInsights(weatherData, location);

// Ask specific questions
const answer = await simpleWeatherAI.generateWeatherAdvice(
  weatherData, 
  location, 
  "What should I wear today?"
);
```

## 🎨 Theming System

### Adaptive Theme Architecture

The app features a sophisticated theming system that automatically adapts to day/night cycles:

#### CSS Variables
```css
.theme-day {
  --text-primary: #1e293b;
  --text-secondary: #475569;
  --text-muted: #64748b;
  --bg-card: rgba(248, 250, 252, 0.8);
  --bg-card-hover: rgba(241, 245, 249, 0.9);
  --border-color: rgba(148, 163, 184, 0.3);
}

.theme-night {
  --text-primary: #f8fafc;
  --text-secondary: #cbd5e1;
  --text-muted: #94a3b8;
  --bg-card: rgba(30, 41, 59, 0.8);
  --bg-card-hover: rgba(51, 65, 85, 0.9);
  --border-color: rgba(71, 85, 105, 0.5);
}
```

#### Theme Detection
- **Automatic**: Based on weather data `localtime` field
- **Fallback**: Uses system time if weather data unavailable
- **Manual Override**: User can manually toggle theme

#### Component Adaptation
All components automatically adapt their styling based on the `isDayTime` prop:
- Background colors and opacity
- Text colors and contrast
- Border colors and shadows
- Icon colors and opacity

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation


1. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

3. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```


### Tailwind Configuration

The app uses Tailwind CSS 4 with custom configuration:

```javascript
// tailwind.config.js
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Custom theme extensions
    },
  },
  plugins: [],
}
```

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Layout Adaptations
- **Mobile**: Single column layout, stacked components
- **Tablet**: Two-column layout for filters and content
- **Desktop**: Multi-column layout with sidebar filters

## 🎯 Performance Optimizations

### Next.js Optimizations
- **App Router**: Latest Next.js routing system
- **Dynamic Imports**: Lazy loading for map components
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic code splitting

### React Optimizations
- **Memoization**: React.memo for expensive components
- **State Management**: Efficient state updates
- **Event Handling**: Optimized event listeners

### CSS Optimizations
- **Tailwind CSS**: Utility-first approach
- **CSS Variables**: Efficient theming
- **Animations**: Hardware-accelerated animations

### AI Optimizations
- **Client-Side Processing**: No external API calls for AI features
- **Rule-Based Intelligence**: Fast, deterministic responses
- **Cached Responses**: Efficient state management for AI insights
- **TypeScript Performance**: Compile-time optimizations for AI interfaces

## 🚀 AI Features Showcase

### Smart Weather Insights
The AI analyzes current weather conditions and provides:
- **Intelligent Summaries**: Natural language descriptions of weather conditions
- **Personalized Recommendations**: Tailored advice based on temperature, humidity, wind, and UV
- **Clothing Guidance**: Specific suggestions for what to wear
- **Activity Recommendations**: Weather-appropriate activities and suggestions
- **Health & Safety Tips**: Important safety information based on current conditions

### Interactive AI Chat
Ask the AI questions about:
- "What should I wear today?"
- "Is it safe to go outside?"
- "What activities can I do in this weather?"
- "Should I bring an umbrella?"
- "Is it too windy for a picnic?"

### No External Dependencies
- ✅ **No API Keys Required** - All AI processing happens locally
- ✅ **Privacy-Focused** - Weather data stays on your device
- ✅ **Fast Responses** - Instant AI insights without network delays
- ✅ **Offline Capable** - Works without internet connection for AI features

