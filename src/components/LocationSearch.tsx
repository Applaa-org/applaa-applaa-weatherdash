import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X, MapPin } from 'lucide-react';
import { weatherService } from '@/services/weatherService';
import { Location } from '@/types/weather';
import { showError } from '@/utils/toast';

interface LocationSearchProps {
  onLocationSelect: (location: string) => void;
  onClose: () => void;
}

const LocationSearch: React.FC<LocationSearchProps> = ({ onLocationSelect, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Location[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (searchQuery.trim().length > 1) {
        searchLocations();
      } else {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  const searchLocations = async () => {
    try {
      setLoading(true);
      const results = await weatherService.searchLocations(searchQuery);
      setSuggestions(results);
    } catch (error) {
      showError('Failed to search locations');
      console.error('Error searching locations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSelect = (location: Location) => {
    onLocationSelect(location.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onLocationSelect(searchQuery.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md max-h-96 overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Search Location</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="p-1 h-8 w-8"
          >
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Enter city name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4"
                autoFocus
              />
            </div>
          </form>

          {loading && (
            <div className="text-center py-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500 mx-auto"></div>
              <p className="text-sm text-gray-500 mt-2">Searching...</p>
            </div>
          )}

          {suggestions.length > 0 && (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {suggestions.map((location, index) => (
                <button
                  key={index}
                  onClick={() => handleLocationSelect(location)}
                  className="w-full text-left p-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center"
                >
                  <MapPin className="w-4 h-4 mr-3 text-gray-400" />
                  <div>
                    <p className="font-medium">{location.name}</p>
                    <p className="text-sm text-gray-500">{location.country}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {searchQuery.trim().length > 1 && !loading && suggestions.length === 0 && (
            <div className="text-center py-4">
              <p className="text-sm text-gray-500">No locations found</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onLocationSelect(searchQuery.trim())}
                className="mt-2"
              >
                Use "{searchQuery.trim()}"
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default LocationSearch;