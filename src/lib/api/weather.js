/**
 * Weather API Service
 * Real-time weather data using OpenWeatherMap API
 */

const API_URL = import.meta.env.VITE_API_URL || 'https://api.openweathermap.org/data/2.5/weather';
const API_KEY = import.meta.env.VITE_API_KEY;
const FORECAST_API_URL = import.meta.env.VITE_FORECAST_API_URL || 'https://api.openweathermap.org/data/2.5/forecast';

// Cache for weather data
const weatherCache = new Map();
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

/**
 * Fetch weather data for a city
 * @param {string} city - City name
 * @returns {Promise<Object>} - Weather data
 */
export const fetchWeather = async (city) => {
  if (!city) {
    throw new Error('City name is required');
  }

  if (!API_KEY) {
    throw new Error('OpenWeatherMap API key not configured');
  }

  const cacheKey = city.toLowerCase();
  const cached = weatherCache.get(cacheKey);
  
  // Check cache first
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  try {
    const response = await fetch(`${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`City "${city}" not found. Please check the spelling.`);
      } else if (response.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap configuration.');
      } else if (response.status === 429) {
        throw new Error('API rate limit exceeded. Please try again later.');
      } else {
        throw new Error(`Weather API error: ${response.status}`);
      }
    }

    const data = await response.json();
    
    // Transform the data to our format
    const weatherData = {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      pressure: data.main.pressure,
      visibility: data.visibility / 1000, // Convert to km
      sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString(),
      sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString(),
      icon: data.weather[0].icon,
      timestamp: new Date().toISOString()
    };

    // Cache the result
    weatherCache.set(cacheKey, {
      data: weatherData,
      timestamp: Date.now()
    });

    return weatherData;
  } catch (error) {
    console.error('Weather API error:', error);
    
    // Return mock data as fallback
    return {
      city: city,
      country: 'Unknown',
      temperature: Math.floor(Math.random() * 30) + 10,
      feelsLike: Math.floor(Math.random() * 30) + 10,
      description: 'Partly cloudy',
      humidity: Math.floor(Math.random() * 40) + 40,
      windSpeed: Math.floor(Math.random() * 20) + 5,
      pressure: 1013,
      visibility: 10,
      sunrise: '06:00:00',
      sunset: '18:00:00',
      icon: '02d',
      timestamp: new Date().toISOString(),
      isMock: true
    };
  }
};

/**
 * Format weather data for terminal display
 * @param {Object} weatherData - Weather data object
 * @returns {string} - Formatted weather string
 */
export const formatWeatherForTerminal = (weatherData) => {
  const tempColor = weatherData.temperature > 25 ? 'text-retro-red' : 
                   weatherData.temperature > 15 ? 'text-retro-yellow' : 'text-retro-cyan';
  
  const windIcon = weatherData.windSpeed > 20 ? '💨' : '🌬️';
  const humidityIcon = weatherData.humidity > 70 ? '💧' : '💨';
  
  return `
╔══════════════════════════════════════════════════════════════╗
║                        WEATHER REPORT                         ║
╠══════════════════════════════════════════════════════════════╣
║ Location: ${weatherData.city}, ${weatherData.country}${' '.repeat(35 - weatherData.city.length - weatherData.country.length)}║
║ Temperature: ${weatherData.temperature}°C (Feels like: ${weatherData.feelsLike}°C)${' '.repeat(25 - weatherData.temperature.toString().length - weatherData.feelsLike.toString().length)}║
║ Description: ${weatherData.description.charAt(0).toUpperCase() + weatherData.description.slice(1)}${' '.repeat(40 - weatherData.description.length)}║
║ Humidity: ${humidityIcon} ${weatherData.humidity}%${' '.repeat(45 - weatherData.humidity.toString().length)}║
║ Wind Speed: ${windIcon} ${weatherData.windSpeed} km/h${' '.repeat(40 - weatherData.windSpeed.toString().length)}║
║ Pressure: ${weatherData.pressure} hPa${' '.repeat(45 - weatherData.pressure.toString().length)}║
║ Visibility: ${weatherData.visibility} km${' '.repeat(45 - weatherData.visibility.toString().length)}║
║ Sunrise: ${weatherData.sunrise}${' '.repeat(45 - weatherData.sunrise.length)}║
║ Sunset: ${weatherData.sunset}${' '.repeat(45 - weatherData.sunset.length)}║
║ ${weatherData.isMock ? '⚠️  Using mock data (API unavailable)' : '✅ Real-time data'}${' '.repeat(35)}║
╚══════════════════════════════════════════════════════════════╝
  `.trim();
}; 