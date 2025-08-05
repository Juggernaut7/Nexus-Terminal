/**
 * Weather API Service
 * Uses OpenWeatherMap API for weather data
 * Implements caching with localStorage for standalone functionality
 */

const WEATHER_API_KEY = 'YOUR_API_KEY'; // Replace with actual API key
const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

/**
 * Get cached weather data
 * @param {string} city - City name
 * @returns {Object|null} - Cached weather data or null
 */
const getCachedWeather = (city) => {
  try {
    const cached = localStorage.getItem(`weather_${city.toLowerCase()}`);
    if (cached) {
      const data = JSON.parse(cached);
      const now = Date.now();
      
      // Check if cache is still valid
      if (now - data.timestamp < CACHE_DURATION) {
        return data.weather;
      }
    }
  } catch (error) {
    console.error('Error reading cached weather:', error);
  }
  return null;
};

/**
 * Cache weather data
 * @param {string} city - City name
 * @param {Object} weatherData - Weather data to cache
 */
const cacheWeather = (city, weatherData) => {
  try {
    const cacheData = {
      weather: weatherData,
      timestamp: Date.now()
    };
    localStorage.setItem(`weather_${city.toLowerCase()}`, JSON.stringify(cacheData));
  } catch (error) {
    console.error('Error caching weather data:', error);
  }
};

/**
 * Fetch current weather for a city
 * @param {string} city - City name
 * @returns {Promise<Object>} - Weather data
 */
export const fetchWeather = async (city) => {
  // Check cache first
  const cached = getCachedWeather(city);
  if (cached) {
    return {
      ...cached,
      source: 'cache',
      cached: true
    };
  }

  try {
    // For demo purposes, return mock data if no API key
    if (!WEATHER_API_KEY || WEATHER_API_KEY === 'YOUR_API_KEY') {
      const mockData = generateMockWeather(city);
      cacheWeather(city, mockData);
      return {
        ...mockData,
        source: 'mock',
        cached: false
      };
    }

    const response = await fetch(
      `${WEATHER_BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${WEATHER_API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    const data = await response.json();
    
    const weatherData = {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feels_like: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      wind_speed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      wind_direction: data.wind.deg,
      visibility: data.visibility / 1000, // Convert to km
      sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString(),
      sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString(),
      timestamp: new Date().toISOString()
    };

    cacheWeather(city, weatherData);
    
    return {
      ...weatherData,
      source: 'api',
      cached: false
    };

  } catch (error) {
    console.error('Error fetching weather:', error);
    
    // Return mock data as fallback
    const mockData = generateMockWeather(city);
    return {
      ...mockData,
      source: 'fallback',
      cached: false,
      error: error.message
    };
  }
};

/**
 * Generate mock weather data for demo purposes
 * @param {string} city - City name
 * @returns {Object} - Mock weather data
 */
const generateMockWeather = (city) => {
  const temperatures = [18, 22, 25, 28, 30, 32, 35];
  const descriptions = [
    'clear sky', 'few clouds', 'scattered clouds', 'broken clouds',
    'shower rain', 'rain', 'thunderstorm', 'snow', 'mist'
  ];
  
  return {
    city: city,
    country: 'Demo',
    temperature: temperatures[Math.floor(Math.random() * temperatures.length)],
    feels_like: temperatures[Math.floor(Math.random() * temperatures.length)],
    humidity: Math.floor(Math.random() * 40) + 40, // 40-80%
    pressure: Math.floor(Math.random() * 50) + 1000, // 1000-1050 hPa
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    icon: '01d',
    wind_speed: Math.floor(Math.random() * 20) + 5, // 5-25 km/h
    wind_direction: Math.floor(Math.random() * 360),
    visibility: Math.floor(Math.random() * 5) + 5, // 5-10 km
    sunrise: '06:30:00',
    sunset: '18:45:00',
    timestamp: new Date().toISOString()
  };
};

/**
 * Get weather icon URL
 * @param {string} iconCode - Weather icon code
 * @returns {string} - Icon URL
 */
export const getWeatherIcon = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

/**
 * Format weather data for terminal display
 * @param {Object} weatherData - Weather data
 * @returns {string} - Formatted weather string
 */
export const formatWeatherForTerminal = (weatherData) => {
  const { city, country, temperature, feels_like, humidity, description, wind_speed } = weatherData;
  
  return `
╔══════════════════════════════════════════════════════════════╗
║                    WEATHER REPORT - ${city.toUpperCase()}                    ║
╠══════════════════════════════════════════════════════════════╣
║ Location: ${city}, ${country}${' '.repeat(30 - city.length - country.length)}║
║ Temperature: ${temperature}°C (feels like ${feels_like}°C)${' '.repeat(25 - temperature.toString().length - feels_like.toString().length)}║
║ Conditions: ${description}${' '.repeat(40 - description.length)}║
║ Humidity: ${humidity}%${' '.repeat(45 - humidity.toString().length)}║
║ Wind Speed: ${wind_speed} km/h${' '.repeat(40 - wind_speed.toString().length)}║
║ Data Source: ${weatherData.source}${' '.repeat(40 - weatherData.source.length)}║
╚══════════════════════════════════════════════════════════════╝
  `.trim();
}; 