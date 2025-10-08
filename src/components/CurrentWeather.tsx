import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock } from 'lucide-react';
import { WeatherData } from '@/types/weather';
import { format } from 'date-fns';

interface CurrentWeatherProps {
  weather: WeatherData;
}

const CurrentWeather: React.FC<CurrentWeatherProps> = ({ weather }) => {
  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'MMM dd, yyyy');
  };

  const formatTime = (dateString: string) => {
    return format(new Date(dateString), 'h:mm a');
  };

  return (
    <Card className="bg-white/90 backdrop-blur-sm h-full">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Current Weather</CardTitle>
        <div className="flex items-center text-sm text-gray-500 space-x-4">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {formatDate(weather.lastUpdated)}
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {formatTime(weather.lastUpdated)}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="text-6xl mr-4">{weather.icon}</div>
            <div>
              <p className="text-5xl font-bold">{weather.temperature}°F</p>
              <p className="text-lg text-gray-600">Feels like {weather.feelsLike}°F</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-semibold">{weather.condition}</p>
            <p className="text-sm text-gray-500">{weather.location}, {weather.country}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CurrentWeather;