/**
 * Main Library Index
 * Centralized exports for all library modules
 */

// API Services
export { fetchWeather, formatWeatherForTerminal } from './api/weather.js';
export { fetchCrypto, formatCryptoForTerminal } from './api/crypto.js';
export { fetchNews, formatNewsForTerminal, getNewsCategories } from './api/news.js';
export { 
  generateAIResponse, 
  generateCode, 
  generateCreativeText, 
  analyzeText, 
  generateASCIIArt 
} from './api/ai.js';

// Utils
export { parseCommand, executeCommand } from './utils/commandParser.js';

// Constants
export * from './constants/commands.js';
export * from './constants/theme.js'; 