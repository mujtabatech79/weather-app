import { useState, useCallback } from 'react';
import { toast } from 'react-hot-toast';

export const useLocation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const getCurrentLocation = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        const errorMsg = 'Geolocation is not supported by your browser';
        setError(errorMsg);
        toast.error('Your browser does not support location services');
        reject(errorMsg);
        return;
      }

      setLoading(true);
      setPermissionDenied(false);
      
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