import React, { useState, useEffect } from 'react';
import { useEco } from '../../context/EcoContext';
import { searchRealLocations, UserLocation } from '../../services/locationService';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { MapPin, Navigation, Search, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export interface LocationSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LocationSelectorModal: React.FC<LocationSelectorModalProps> = ({ isOpen, onClose }) => {
  const { currentLocation, setLocation, useGpsLocation, isLocationLoading, locationError } = useEco();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<UserLocation[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  // Debounced Real Geocoding Search
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.trim().length < 2) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      const results = await searchRealLocations(searchQuery);
      setSearchResults(results);
      setIsSearching(false);
    }, 350);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSelectLocation = (loc: UserLocation) => {
    setLocation(loc);
    setSearchQuery('');
    setSearchResults([]);
    setLocalError(null);
    onClose();
  };

  const handleGpsClick = async () => {
    setLocalError(null);
    try {
      await useGpsLocation();
      onClose();
    } catch (err: any) {
      setLocalError(err.message || 'GPS location access denied.');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Select Your Environmental Location"
      subtitle="Your location configures local weather, air quality (AQI), route navigation, and government incentives."
    >
      <div className="space-y-6 font-sans">
        {/* Active Location Display Banner */}
        <div className="p-4 bg-forest-50/80 border border-forest-200 rounded-2xl flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[10px] uppercase font-bold text-forest-700 tracking-wider block">
              Active Context Location
            </span>
            <h4 className="text-base font-serif font-bold text-forest-900 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-forest-700" />
              {currentLocation.formattedAddress}
            </h4>
            <span className="text-[11px] text-charcoal-600 block">
              Coordinates: {currentLocation.latitude}°, {currentLocation.longitude}° • {currentLocation.timezone}
            </span>
          </div>

          <Badge variant={currentLocation.isGpsSource ? 'forest' : 'sage'} size="sm">
            {currentLocation.isGpsSource ? 'GPS Verified' : 'Geocoded'}
          </Badge>
        </div>

        {/* Action 1: Use Current GPS Location */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
            Option 1: Device GPS
          </label>

          <Button
            variant="outline"
            fullWidth
            onClick={handleGpsClick}
            disabled={isLocationLoading}
            icon={isLocationLoading ? <Loader2 className="w-4 h-4 animate-spin text-forest-700" /> : <Navigation className="w-4 h-4 text-forest-700" />}
          >
            {isLocationLoading ? 'Obtaining GPS Coordinates...' : 'Use Current Device GPS Location'}
          </Button>

          {(localError || locationError) && (
            <div className="p-3 bg-earth-50 border border-earth-200 rounded-xl text-xs text-earth-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-earth-600 shrink-0 mt-0.5" />
              <span>{localError || locationError}</span>
            </div>
          )}
        </div>

        {/* Action 2: Manual Real-World Geocoding Search */}
        <div className="space-y-3 pt-2 border-t border-sand-200">
          <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
            Option 2: Search City / Region (Worldwide)
          </label>

          <div className="relative">
            <div className="flex items-center gap-2 px-3.5 py-2.5 bg-sand-50 border border-sand-300 rounded-xl focus-within:ring-2 focus-within:ring-forest-600">
              <Search className="w-4 h-4 text-charcoal-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Type any city e.g. Mumbai, Pune, Delhi, Bengaluru, London..."
                className="w-full text-xs font-semibold bg-transparent focus:outline-none text-charcoal-900 placeholder:text-charcoal-400"
              />
              {isSearching && <Loader2 className="w-4 h-4 text-forest-700 animate-spin shrink-0" />}
            </div>

            {/* Geocoding Search Results Dropdown */}
            {searchResults.length > 0 && (
              <div className="mt-2 space-y-1 max-h-60 overflow-y-auto bg-white border border-sand-300 rounded-2xl shadow-lg p-2">
                {searchResults.map((loc, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectLocation(loc)}
                    className="w-full text-left p-3 hover:bg-forest-50 rounded-xl transition-colors flex items-center justify-between text-xs group"
                  >
                    <div>
                      <span className="font-bold text-charcoal-900 group-hover:text-forest-900 block">
                        {loc.formattedAddress}
                      </span>
                      <span className="text-[10px] text-charcoal-500 block">
                        Lat: {loc.latitude}°, Lon: {loc.longitude}° • Timezone: {loc.timezone}
                      </span>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-forest-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};
