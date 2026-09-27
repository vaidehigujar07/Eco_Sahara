export interface UserLocation {
  city: string;
  state: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  formattedAddress: string;
  isGpsSource: boolean;
}

export const DEFAULT_LOCATION: UserLocation = {
  city: 'Pune',
  state: 'Maharashtra',
  country: 'India',
  latitude: 18.5204,
  longitude: 73.8567,
  timezone: 'Asia/Kolkata',
  formattedAddress: 'Pune, Maharashtra, India',
  isGpsSource: false,
};

/**
 * Searches real-world locations using the Open-Meteo Geocoding API.
 * Supports any city worldwide (e.g. Mumbai, Pune, Delhi, Bengaluru, London, Tokyo, New York).
 */
export async function searchRealLocations(query: string): Promise<UserLocation[]> {
  if (!query || query.trim().length < 2) return [];

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.trim())}&count=6&language=en&format=json`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Geocoding search network error');

    const data = await response.json();
    if (!data.results || !Array.isArray(data.results)) return [];

    return data.results.map((res: any) => {
      const city = res.name || 'Unknown City';
      const state = res.admin1 || res.admin2 || res.country || '';
      const country = res.country || '';
      const formattedAddress = [city, state, country].filter(Boolean).join(', ');

      return {
        city,
        state,
        country,
        latitude: Number(res.latitude.toFixed(4)),
        longitude: Number(res.longitude.toFixed(4)),
        timezone: res.timezone || 'UTC',
        formattedAddress,
        isGpsSource: false,
      };
    });
  } catch (err) {
    console.warn('Real geocoding API error:', err);
    return [];
  }
}

/**
 * Reverse geocodes exact latitude and longitude into readable location details.
 */
export async function reverseGeocodeLocation(lat: number, lon: number): Promise<UserLocation> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`;
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'EcoSaharaClimateApp/1.0',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const addr = data.address || {};
      const city = addr.city || addr.town || addr.village || addr.suburb || addr.county || 'Detected Location';
      const state = addr.state || addr.region || '';
      const country = addr.country || '';
      const formattedAddress = [city, state, country].filter(Boolean).join(', ');

      return {
        city,
        state,
        country,
        latitude: Number(lat.toFixed(4)),
        longitude: Number(lon.toFixed(4)),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        formattedAddress,
        isGpsSource: true,
      };
    }
  } catch (err) {
    console.warn('Reverse geocoding error, using coordinate fallback:', err);
  }

  return {
    city: `GPS Location (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)`,
    state: 'Detected Coordinates',
    country: 'Earth',
    latitude: Number(lat.toFixed(4)),
    longitude: Number(lon.toFixed(4)),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    formattedAddress: `Lat: ${lat.toFixed(4)}, Lon: ${lon.toFixed(4)}`,
    isGpsSource: true,
  };
}

/**
 * Obtains real device/browser GPS coordinates and reverse geocodes them.
 */
export function getCurrentGpsLocation(): Promise<UserLocation> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation API is not supported by your browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async position => {
        try {
          const { latitude, longitude } = position.coords;
          const userLoc = await reverseGeocodeLocation(latitude, longitude);
          resolve(userLoc);
        } catch (err) {
          reject(err);
        }
      },
      error => {
        let msg = 'Unable to retrieve your location.';
        if (error.code === error.PERMISSION_DENIED) {
          msg = 'GPS Location permission denied. Please select your location manually using search.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          msg = 'GPS location position unavailable. Please search manually.';
        } else if (error.code === error.TIMEOUT) {
          msg = 'GPS location request timed out. Please try again or search manually.';
        }
        reject(new Error(msg));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000,
      }
    );
  });
}
