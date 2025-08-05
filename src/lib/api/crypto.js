/**
 * Cryptocurrency API Service
 * Real-time crypto data using CoinGecko API
 */

import axios from 'axios';

const COINGECKO_API_BASE_URL = 'https://api.coingecko.com/api/v3';

const coingeckoApi = axios.create({
  baseURL: COINGECKO_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Cache for crypto data
const cryptoCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

/**
 * Get market data for cryptocurrencies
 * @param {string} vsCurrency - Currency to compare against (default: usd)
 * @param {number} perPage - Number of results per page (default: 20)
 * @param {number} page - Page number (default: 1)
 * @returns {Promise<Array>} - Market data array
 */
export const getMarketData = async (vsCurrency = 'usd', perPage = 20, page = 1) => {
  try {
    const response = await coingeckoApi.get('/coins/markets', {
      params: {
        vs_currency: vsCurrency,
        order: 'market_cap_desc',
        per_page: perPage,
        page: page,
        sparkline: false,
        price_change_percentage: '24h',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching market data:', error);
    throw error;
  }
};

/**
 * Get detailed information for a single cryptocurrency
 * @param {string} coinId - Coin ID (e.g., 'bitcoin', 'ethereum')
 * @returns {Promise<Object>} - Detailed coin data
 */
export const getCoinDetails = async (coinId) => {
  try {
    const response = await coingeckoApi.get(`/coins/${coinId}`, {
      params: {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: false,
      },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching details for coin ${coinId}:`, error);
    throw error;
  }
};

/**
 * Get historical market data (price chart)
 * @param {string} coinId - Coin ID
 * @param {number} days - Number of days (default: 7)
 * @param {string} vsCurrency - Currency to compare against (default: usd)
 * @returns {Promise<Object>} - Historical data
 */
export const getCoinHistoricalData = async (coinId, days = 7, vsCurrency = 'usd') => {
  try {
    const response = await coingeckoApi.get(`/coins/${coinId}/market_chart`, {
      params: {
        vs_currency: vsCurrency,
        days: days,
        interval: days === 1 ? 'hourly' : 'daily',
      },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching historical data for coin ${coinId}:`, error);
    throw error;
  }
};

/**
 * Fetch crypto data for specific symbols
 * @param {string} symbols - Comma-separated list of symbols
 * @returns {Promise<Array>} - Crypto data array
 */
export const fetchCrypto = async (symbols) => {
  if (!symbols) {
    throw new Error('Symbols are required');
  }

  const symbolList = symbols.split(',').map(s => s.trim().toLowerCase());
  const cacheKey = symbolList.sort().join(',');
  
  // Check cache first
  const cached = cryptoCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  try {
    // Get market data for top 100 coins to find our symbols
    const marketData = await getMarketData('usd', 100, 1);
    
    const cryptoData = [];
    
    for (const symbol of symbolList) {
      const coin = marketData.find(coin => 
        coin.symbol.toLowerCase() === symbol || 
        coin.id.toLowerCase() === symbol ||
        coin.name.toLowerCase() === symbol
      );
      
      if (coin) {
        cryptoData.push({
          id: coin.id,
          symbol: coin.symbol.toUpperCase(),
          name: coin.name,
          price: coin.current_price,
          change24h: coin.price_change_percentage_24h,
          marketCap: coin.market_cap,
          volume24h: coin.total_volume,
          circulatingSupply: coin.circulating_supply,
          maxSupply: coin.max_supply,
          image: coin.image,
          lastUpdated: coin.last_updated,
          isReal: true
        });
      } else {
        // Add mock data for unknown symbols
        cryptoData.push({
          id: symbol,
          symbol: symbol.toUpperCase(),
          name: symbol.charAt(0).toUpperCase() + symbol.slice(1),
          price: Math.random() * 1000 + 1,
          change24h: (Math.random() - 0.5) * 20,
          marketCap: Math.random() * 1000000000 + 1000000,
          volume24h: Math.random() * 100000000 + 1000000,
          circulatingSupply: Math.random() * 1000000000 + 1000000,
          maxSupply: null,
          image: null,
          lastUpdated: new Date().toISOString(),
          isMock: true
        });
      }
    }

    // Cache the result
    cryptoCache.set(cacheKey, {
      data: cryptoData,
      timestamp: Date.now()
    });

    return cryptoData;
  } catch (error) {
    console.error('Crypto API error:', error);
    
    // Return mock data as fallback
    return symbolList.map(symbol => ({
      id: symbol,
      symbol: symbol.toUpperCase(),
      name: symbol.charAt(0).toUpperCase() + symbol.slice(1),
      price: Math.random() * 1000 + 1,
      change24h: (Math.random() - 0.5) * 20,
      marketCap: Math.random() * 1000000000 + 1000000,
      volume24h: Math.random() * 100000000 + 1000000,
      circulatingSupply: Math.random() * 1000000000 + 1000000,
      maxSupply: null,
      image: null,
      lastUpdated: new Date().toISOString(),
      isMock: true
    }));
  }
};

/**
 * Format crypto data for terminal display
 * @param {Array} cryptoData - Array of crypto data objects
 * @returns {string} - Formatted crypto string
 */
export const formatCryptoForTerminal = (cryptoData) => {
  if (!cryptoData || cryptoData.length === 0) {
    return 'No cryptocurrency data available.';
  }

  let output = `
╔══════════════════════════════════════════════════════════════╗
║                    CRYPTOCURRENCY MARKET                      ║
╠══════════════════════════════════════════════════════════════╣`;

  cryptoData.forEach((crypto, index) => {
    const changeColor = crypto.change24h > 0 ? 'text-retro-light-green' : 'text-retro-red';
    const changeIcon = crypto.change24h > 0 ? '📈' : '📉';
    const statusIcon = crypto.isMock ? '⚠️' : '✅';
    
    output += `
║ ${crypto.symbol} - ${crypto.name}${' '.repeat(35 - crypto.symbol.length - crypto.name.length)}║
║ Price: $${crypto.price.toLocaleString()}${' '.repeat(45 - crypto.price.toLocaleString().length)}║
║ 24h Change: ${changeIcon} ${crypto.change24h.toFixed(2)}%${' '.repeat(40 - crypto.change24h.toFixed(2).length)}║
║ Market Cap: $${(crypto.marketCap / 1000000).toFixed(2)}M${' '.repeat(40 - (crypto.marketCap / 1000000).toFixed(2).length)}║
║ Volume (24h): $${(crypto.volume24h / 1000000).toFixed(2)}M${' '.repeat(35 - (crypto.volume24h / 1000000).toFixed(2).length)}║
║ ${statusIcon} ${crypto.isMock ? 'Mock data' : 'Real-time data'}${' '.repeat(45)}║`;
    
    if (index < cryptoData.length - 1) {
      output += `
║ ────────────────────────────────────────────────────────────── ║`;
    }
  });

  output += `
╚══════════════════════════════════════════════════════════════╝`;

  return output.trim();
};

/**
 * Get trending cryptocurrencies
 * @returns {Promise<Array>} - Trending cryptocurrencies
 */
export const getTrendingCrypto = async () => {
  try {
    // Mock trending data
    const trending = [
      { symbol: 'BTC', name: 'Bitcoin', rank: 1 },
      { symbol: 'ETH', name: 'Ethereum', rank: 2 },
      { symbol: 'SOL', name: 'Solana', rank: 3 },
      { symbol: 'ADA', name: 'Cardano', rank: 4 },
      { symbol: 'DOT', name: 'Polkadot', rank: 5 }
    ];
    
    return trending;
  } catch (error) {
    console.error('Error fetching trending crypto:', error);
    return [];
  }
}; 