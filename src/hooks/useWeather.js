import { useState, useCallback } from 'react';
import { geocodeCity, reverseGeocode, fetchWeatherData, getWeatherInfo } from '../utils/openMeteoApi';
import { toast } from 'react-hot-toast';

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cityInfo, setCityInfo] = useState(null);

  const getWeather = useCallback(async (cityOrLat, lon = null, isLocationRequest = false) => {
    setLoading(true);
    setError(null);
    
    try {
      let lat, lonVal, cityData;
      
      if (typeof cityOrLat === 'string') {
        // City name search
        cityData = await geocodeCity(cityOrLat);
        lat = cityData.latitude;
        lonVal = cityData.longitude;
      } else {
        // Coordinates (from location)
        lat = cityOrLat;
        lonVal = lon;
        
        if (isLocationRequest) {
          toast.loading('Getting your location name...', { id: 'reverse-geocode' });
          const locationData = await reverseGeocode(lat, lonVal);
          cityData = {
            name: locationData.name,
            country: locationData.country,
            admin1: locationData.admin1,
            latitude: lat,
            longitude: lonVal
          };
          toast.success(`📍 Welcome, ${cityData.name}!`, { id: 'reverse-geocode' });
        } else {
          cityData = { name: 'Your Location', latitude: lat, longitude: lonVal };
        }
      }
      
      // Fetch weather data
      const weatherData = await fetchWeatherData(lat, lonVal);
      
      const currentWeather = weatherData.current_weather;
      const weatherInfo = getWeatherInfo(currentWeather.weathercode, true);
      
      const dailyForecast = weatherData.daily.time.map((date, index) => ({
        date: date,
        temp_max: weatherData.daily.temperature_2m_max[index],
        temp_min: weatherData.daily.temperature_2m_min[index],
        precipitation: weatherData.daily.precipitation_probability_max[index],
        wind_speed: weatherData.daily.wind_speed_10m_max[index],
        weather_code: weatherData.daily.weather_code[index],
        weather_info: getWeatherInfo(weatherData.daily.weather_code[index], true),
        sunrise: weatherData.daily.sunrise?.[index],
        sunset: weatherData.daily.sunset?.[index],
        uv_index_max: weatherData.daily.uv_index_max?.[index]
      }));
      
      setCityInfo(cityData);
      setWeather({
        current: {
          temperature: currentWeather.temperature,
          wind_speed: currentWeather.windspeed,
          weather_code: currentWeather.weathercode,
          weather_info: weatherInfo
        },
        daily: dailyForecast,
        hourly: weatherData.hourly
      });
      
      return { name: cityData.name };
    } catch (err) {
      setError(err.message);
      setWeather(null);
      toast.error(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { weather, cityInfo, loading, error, getWeather };
};