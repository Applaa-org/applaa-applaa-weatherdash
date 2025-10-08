import { WeatherData, ForecastData, ForecastDay, Location } from '@/types/weather';

// Mock weather data generator
const generateMockWeatherData = (location: string): WeatherData => {
  const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy', 'Stormy'];
  const icons = ['☀️', '⛅', '☁️', '🌧️', '⛈️'];
  const randomIndex = Math.floor(Math.random() * conditions.length);
  
  return {
    location,
    country: 'United States',
    temperature: Math.floor(Math.random() * 30) + 50,
    feelsLike: Math.floor(Math.random() * 30) + 50,
    condition: conditions[randomIndex],
    icon: icons[randomIndex],
    humidity: Math.floor(Math.random() * 40) + 40,
    windSpeed: Math.floor(Math.random() * 20) + 5,
    pressure: Math.floor(Math.random() * 50) + 1000,
    visibility: Math.floor(Math.random() * 5) + 5,
    uvIndex: Math.floor(Math.random() * 10) + 1,
    lastUpdated: new Date().toISOString(),
  };
};

const generateMockForecast = (location: string): ForecastDay[] => {
  const days = ['Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday'];
  const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy', 'Stormy'];
  const icons = ['☀️', '⛅', '☁️', '🌧️', '⛈️'];
  
  return days.map((day, index) => {
    const randomIndex = Math.floor(Math.random() * conditions.length);
    const baseTemp = Math.floor(Math.random() * 30) + 50;
    
    return {
      date: new Date(Date.now() + index * 24 * 60 * 60 * 1000).toISOString(),
      day,
      high: baseTemp + Math.floor(Math.random() * 10),
      low: baseTemp - Math.floor(Math.random() * 15),
      condition: conditions[randomIndex],
      icon: icons[randomIndex],
      humidity: Math.floor(Math.random() * 40) + 40,
      windSpeed: Math.floor(Math.random() * 20) + 5,
      precipitation: Math.floor(Math.random() * 80),
    };
  });
};

// Mock locations data
const mockLocations: Location[] = [
  { name: 'New York', country: 'United States', lat: 40.7128, lon: -74.0060 },
  { name: 'Los Angeles', country: 'United States', lat: 34.0522, lon: -118.2437 },
  { name: 'Chicago', country: 'United States', lat: 41.8781, lon: -87.6298 },
  { name: 'Miami', country: 'United States', lat: 25.7617, lon: -80.1918 },
  { name: 'Seattle', country: 'United States', lat: 47.6062, lon: -122.3321 },
  { name: 'London', country: 'United Kingdom', lat: 51.5074, lon: -0.1278 },
  { name: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522 },
  { name: 'Tokyo', country: 'Japan', lat: 35.6762, lon: 139.6503 },
  { name: 'Sydney', country: 'Australia', lat: -33.8688, lon: 151.2093 },
  { name: 'Toronto', country: 'Canada', lat: 43.6532, lon: -79.3832 },
];

export const weatherService = {
  // Get current weather
  async getCurrentWeather(location: string): Promise<WeatherData> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return generateMockWeatherData(location);
  },

  // Get weather forecast
  async getForecast(location: string): Promise<ForecastData> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    const current = generateMockWeatherData(location);
    const forecast = generateMockForecast(location);
    
    return { current, forecast };
  },

  // Search locations
  async searchLocations(query: string): Promise<Location[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (!query.trim()) return [];
    
    return mockLocations.filter(location =>
      location.name.toLowerCase().includes(query.toLowerCase()) ||
      location.country.toLowerCase().includes(query.toLowerCase())
    );
  },

  // Get default location
  getDefaultLocation(): string {
    return 'New York';
  }
};