export const formatTemp = (temp, unit = 'C') => {
  if (unit === 'F') {
    return `${Math.round((temp * 9/5) + 32)}°F`;
  }
  return `${Math.round(temp)}°C`;
};

export const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

export const formatTime = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
};

export const getWeatherIconUrl = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

export const getAirQualityText = (aqi) => {
  const levels = {
    1: { text: 'Good', color: 'text-green-500' },
    2: { text: 'Fair', color: 'text-yellow-500' },
    3: { text: 'Moderate', color: 'text-orange-500' },
    4: { text: 'Poor', color: 'text-red-500' },
    5: { text: 'Very Poor', color: 'text-purple-500' },
  };
  return levels[aqi] || { text: 'Unknown', color: 'text-gray-500' };
};