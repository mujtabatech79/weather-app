import { useState, useCallback } from 'react';
import { toast } from 'react-hot-toast';

const fetchIPLocation = async () => {
  // Primary option: ipwho.is
  try {
    const response = await fetch('https://ipwho.is/');
    if (response.ok) {
      const data = await response.json();
      if (data && data.success && typeof data.latitude === 'number' && typeof data.longitude === 'number') {
        return {
          lat: data.latitude,
          lon: data.longitude,
        };
      }
    }
  } catch (err) {
    console.warn('ipwho.is failed, trying fallback ipapi.co:', err);
  }

  // Secondary fallback: ipapi.co
  try {
    const response = await fetch('https://ipapi.co/json/');
    if (response.ok) {
      const data = await response.json();
      if (data && typeof data.latitude === 'number' && typeof data.longitude === 'number') {
        return {
          lat: data.latitude,
          lon: data.longitude,
        };
      }
    }
  } catch (err) {
    console.error('Both IP geolocation APIs failed:', err);
  }

  throw new Error('IP geolocation failed');
};

export const useLocation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const getCurrentLocation = useCallback(() => {
    return new Promise(async (resolve, reject) => {
      setLoading(true);
      setPermissionDenied(false);
      const toastId = toast.loading('📍 Detecting location...');
      
      try {
        const coords = await fetchIPLocation();
        setLoading(false);
        setError(null);
        toast.success('📍 Location detected via IP!', { id: toastId });
        resolve(coords);
        return;
      } catch (err) {
        console.warn('IP geolocation failed, falling back to browser GPS:', err);
        toast.error('IP detection failed, trying browser GPS...', { id: toastId, duration: 3000 });
      }

      if (!navigator.geolocation) {
        const errorMsg = 'Geolocation is not supported by your browser';
        setError(errorMsg);
        toast.error('Your browser does not support location services');
        reject(errorMsg);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLoading(false);
          setError(null);
          toast.success('📍 Location detected successfully!');
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        (err) => {
          setLoading(false);
          let errorMsg = '';
          
          switch(err.code) {
            case err.PERMISSION_DENIED:
              errorMsg = '❌ Location access denied. Please enable location services in your browser settings.';
              setPermissionDenied(true);
              toast.error('Please enable location services to use automatic weather detection');
              break;
            case err.POSITION_UNAVAILABLE:
              errorMsg = '📍 Location information is unavailable. Please search for a city manually.';
              toast.error(errorMsg);
              break;
            case err.TIMEOUT:
              errorMsg = '⏰ Location request timed out. Please try again or search manually.';
              toast.error(errorMsg);
              break;
            default:
              errorMsg = 'Unable to get your location. Please search for a city.';
              toast.error(errorMsg);
          }
          
          setError(errorMsg);
          reject(errorMsg);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    });
  }, []);

  return { getCurrentLocation, loading, error, permissionDenied };
};