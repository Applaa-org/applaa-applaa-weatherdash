import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ForecastDay } from '@/types/weather';
import { format } from 'date-fns';

interface ForecastListProps {
  forecast: ForecastDay[];
}

const ForecastList: React.FC<ForecastListProps> = ({ forecast }) => {
  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'MMM dd');
  };

  return (
    <Card className="bg-white/90 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-xl font-bold">5-Day Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {forecast.map((day, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 text-center hover:shadow-md transition-shadow"
            >
              <p className="font-semibold text-gray-800 mb-2">{day.day}</p>
              <p className="text-sm text-gray-600 mb-3">{formatDate(day.date)}</p>
              <div className="text-3xl mb-3">{day.icon}</div>
              <div className="space-y-1">
                <p className="text-lg font-bold text-gray-800">{day.high}°</p>
                <p className="text-sm text-gray-600">{day.low}°</p>
              </div>
              <p className="text-sm text-gray-600 mt-2">{day.condition}</p>
              <div className="mt-3 pt-3 border-t border-gray-200 space-y-1">
                <p className="text-xs text-gray-500">💧 {day.humidity}%</p>
                <p className="text-xs text-gray-500">💨 {day.windSpeed} mph</p>
                <p className="text-xs text-gray-500">🌧️ {day.precipitation}%</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ForecastList;