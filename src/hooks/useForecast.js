import { useState } from 'react';

export const useForecast = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Forecast data is now handled in useWeather, this hook is kept for compatibility
  const getForecast = async () => {
    setLoading(false);
    return null;
  };

  return { forecast: null, loading, error, getForecast };
};