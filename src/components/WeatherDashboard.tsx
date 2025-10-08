import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Droplets, Wind, Eye, Gauge, Sun } from 'lucide-react';
import { weatherService } from '@/services/weatherService';
import { WeatherData, ForecastData } from '@/types/weather';
import CurrentWeather from './CurrentWeather';
import ForecastList from './ForecastList';
import LocationSearch from './LocationSearch';
import Header from './Header';
import { showError, showLoading, showSuccess, dismissToast } from '@/utils/toast';

const WeatherDashboard: React.FC = () => {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [currentLocation, setCurrentLocation] = useState('');

  useEffect(() => {
    loadWeatherData(weatherService.getDefaultLocation());
  }, []);

  const loadWeatherData = async (location: string) => {
    try {
      setLoading(true);
      const loadingToast = showLoading('Loading weather data...');
      
      const weatherData = await weatherService.getForecast(location);
      setCurrentWeather(weatherData.current);
      setForecast(weatherData);
      setCurrentLocation(location);
      
      dismissToast(loadingToast);
      showSuccess(`Weather data loaded for ${location}`);
    } catch (error) {
      showError('Failed to load weather data');
      console.error('Error loading weather data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    
    await loadWeatherData(query);
    setSearchQuery('');
    setShowSearch(false);
  };

  const handleLocationSelect = async (location: string) => {
    await loadWeatherData(location);
    setShowSearch(false);
  };

  const handleRefresh = async () => {
    if (currentLocation) {
      await loadWeatherData(currentLocation);
    }
  };

  if (loading && !currentWeather) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-lg">Loading weather data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600">
      <Header onRefresh={handleRefresh} loading={loading} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="text-white mb-4 md:mb-0">
            <div className="flex items-center">
              <MapPin className="w-5 h-5 mr-2" />
              <span className="text-lg font-medium">{currentLocation}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => setShowSearch(!showSearch)}
              variant="secondary"
              className="bg-white/20 hover:bg-white/30 text-white border-none"
            >
              <Search className="w-4 h-4 mr-2" />
              Search Location
            </Button>
          </div>
        </div>

        {/* Location Search */}
        {showSearch && (
          <LocationSearch
            onLocationSelect={handleLocationSelect}
            onClose={() => setShowSearch(false)}
          />
        )}

        {/* Weather Content */}
        {currentWeather && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Current Weather */}
            <div className="lg:col-span-2">
              <CurrentWeather weather={currentWeather} />
            </div>

            {/* Weather Details */}
           ```typescript
            <div className="space-y-4">
              <Card className="bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Droplets className="w-5 h-5 mr-2 text-blue-500" />
                    Humidity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{currentWeather.humidity}%</p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Wind className="w-5 h-5 mr-2 text-gray-500" />
                    Wind Speed
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{currentWeather.windSpeed} mph</p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Gauge className="w-5 h-5 mr-2 text-green-500" />
                    Pressure
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{currentWeather.pressure} mb</p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Eye className="w-5 h-5 mr-2 text-purple-500" />
                    Visibility
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{currentWeather.visibility} mi</p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Sun className="w-5 h-5 mr-2 text-yellow-500" />
                    UV Index
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{currentWeather.uvIndex}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* 5-Day Forecast */}
        {forecast && (
          <div className="mt-8">
            <ForecastList forecast={forecast.forecast} />
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherDashboard;