const BASE_URL = 'https://api.open-meteo.com/v1';

// Forward geocoding - city name to coordinates
export const geocodeCity = async (cityName) => {
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
    );
    const data = await response.json();
    
    if (data.results && data.results.length > 0) {
      const result = data.results[0];
      return {
        name: result.name,
        country: result.country,
        admin1: result.admin1,
        latitude: result.latitude,
        longitude: result.longitude,
        timezone: result.timezone
      };
    }
    throw new Error('City not found');
  } catch (error) {
    throw new Error('Unable to find city');
  }
};

// Reverse geocoding - coordinates to city name
export const reverseGeocode = async (latitude, longitude) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=14&addressdetails=1`,
      {
        headers: {
          'Accept-Language': 'en',
          'User-Agent': 'WeatherWise/1.0 (https://github.com/mujtabatech79/weather-app)'
        }
      }
    );
    const data = await response.json();
    
    if (data && data.address) {
      const city = data.address.city || data.address.town || data.address.village || data.address.hamlet || data.address.municipality;
      const suburb = data.address.suburb || data.address.neighbourhood || data.address.city_district || data.address.quarter;
      const state = data.address.state || data.address.region;
      const country = data.address.country;
      
      let name = '';
      if (city) {
        name = suburb ? `${suburb}, ${city}` : city;
      } else {
        name = suburb || data.address.county || state || 'Your Location';
      }
      
      return {
        name: name,
        admin1: state || '',
        country: country || ''
      };
    }
    return { name: 'Your Location', country: '' };
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    return { name: 'Your Location', country: '' };
  }
};

// Get current weather and extended forecast
export const fetchWeatherData = async (latitude, longitude) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&current_weather=true` +
      `&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m,apparent_temperature,pressure_msl,visibility` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset,uv_index_max` +
      `&timezone=auto` +
      `&forecast_days=16`
    );
    
    if (!response.ok) throw new Error('Weather data fetch failed');
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Unable to fetch weather data');
  }
};

// Helper to map WMO weather codes
export const getWeatherInfo = (weatherCode, isDay = true) => {
  const weatherMap = {
    0: { description: 'Clear sky', icon: isDay ? '01d' : '01n', gradient: 'from-yellow-400 to-orange-500', emoji: '☀️' },
    1: { description: 'Mainly clear', icon: isDay ? '02d' : '02n', gradient: 'from-blue-400 to-blue-300', emoji: '🌤️' },
    2: { description: 'Partly cloudy', icon: isDay ? '03d' : '03n', gradient: 'from-gray-400 to-gray-300', emoji: '⛅' },
    3: { description: 'Overcast', icon: '04d', gradient: 'from-gray-500 to-gray-400', emoji: '☁️' },
    45: { description: 'Foggy', icon: '50d', gradient: 'from-gray-400 to-gray-300', emoji: '🌫️' },
    51: { description: 'Light drizzle', icon: '09d', gradient: 'from-blue-400 to-blue-300', emoji: '🌦️' },
    53: { description: 'Moderate drizzle', icon: '09d', gradient: 'from-blue-500 to-blue-400', emoji: '🌧️' },
    55: { description: 'Dense drizzle', icon: '09d', gradient: 'from-blue-600 to-blue-500', emoji: '🌧️' },
    61: { description: 'Slight rain', icon: '10d', gradient: 'from-blue-500 to-blue-400', emoji: '🌧️' },
    63: { description: 'Moderate rain', icon: '10d', gradient: 'from-blue-600 to-blue-500', emoji: '🌧️' },
    65: { description: 'Heavy rain', icon: '10d', gradient: 'from-blue-700 to-blue-600', emoji: '🌧️' },
    71: { description: 'Slight snow', icon: '13d', gradient: 'from-blue-200 to-blue-100', emoji: '🌨️' },
    73: { description: 'Moderate snow', icon: '13d', gradient: 'from-blue-300 to-blue-200', emoji: '🌨️' },
    75: { description: 'Heavy snow', icon: '13d', gradient: 'from-blue-400 to-blue-300', emoji: '❄️' },
    80: { description: 'Rain showers', icon: '09d', gradient: 'from-blue-500 to-blue-400', emoji: '🌦️' },
    95: { description: 'Thunderstorm', icon: '11d', gradient: 'from-purple-700 to-purple-600', emoji: '⛈️' },
    96: { description: 'Thunderstorm with hail', icon: '11d', gradient: 'from-purple-800 to-purple-700', emoji: '⛈️' }
  };
  
  return weatherMap[weatherCode] || { description: 'Unknown', icon: '01d', gradient: 'from-gray-500 to-gray-400', emoji: '🌡️' };
};