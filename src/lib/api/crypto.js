/**
 * Cryptocurrency API Service
 * Uses CoinGecko API for cryptocurrency data
 * Implements caching with localStorage for standalone functionality
 */

const CRYPTO_BASE_URL = 'https://api.coingecko.com/api/v3';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes (crypto prices change frequently)

/**
 * Get cached crypto data
 * @param {string} symbols - Comma-separated cryptocurrency symbols
 * @returns {Object|null} - Cached crypto data or null
 */
const getCachedCrypto = (symbols) => {
  try {
    const cacheKey = `crypto_${symbols.toLowerCase().replace(/\s/g, '')}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const data = JSON.parse(cached);
      const now = Date.now();
      
      // Check if cache is still valid
      if (now - data.timestamp < CACHE_DURATION) {
        return data.crypto;
      }
    }
  } catch (error) {
    console.error('Error reading cached crypto data:', error);
  }
  return null;
};

/**
 * Cache crypto data
 * @param {string} symbols - Comma-separated cryptocurrency symbols
 * @param {Object} cryptoData - Crypto data to cache
 */
const cacheCrypto = (symbols, cryptoData) => {
  try {
    const cacheKey = `crypto_${symbols.toLowerCase().replace(/\s/g, '')}`;
    const cacheData = {
      crypto: cryptoData,
      timestamp: Date.now()
    };
    localStorage.setItem(cacheKey, JSON.stringify(cacheData));
  } catch (error) {
    console.error('Error caching crypto data:', error);
  }
};

/**
 * Fetch cryptocurrency prices
 * @param {string} symbols - Comma-separated cryptocurrency symbols (e.g., "btc,eth,doge")
 * @returns {Promise<Object>} - Crypto data
 */
export const fetchCrypto = async (symbols) => {
  const symbolArray = symbols.split(',').map(s => s.trim().toLowerCase());
  
  // Check cache first
  const cached = getCachedCrypto(symbols);
  if (cached) {
    return {
      ...cached,
      source: 'cache',
      cached: true
    };
  }

  try {
    // For demo purposes, return mock data
    const mockData = generateMockCrypto(symbolArray);
    cacheCrypto(symbols, mockData);
    return {
      ...mockData,
      source: 'mock',
      cached: false
    };

    // Uncomment below for real API usage
    /*
    const response = await fetch(
      `${CRYPTO_BASE_URL}/simple/price?ids=${symbolArray.join(',')}&vs_currencies=usd,eur&include_24hr_change=true&include_market_cap=true`
    );

    if (!response.ok) {
      throw new Error(`Crypto API error: ${response.status}`);
    }

    const data = await response.json();
    
    const cryptoData = {
      timestamp: new Date().toISOString(),
      currencies: symbolArray.map(symbol => {
        const coinData = data[symbol];
        if (!coinData) {
          return {
            symbol: symbol.toUpperCase(),
            name: symbol,
            price_usd: 'N/A',
            price_eur: 'N/A',
            change_24h: 'N/A',
            market_cap: 'N/A',
            error: 'Data not available'
          };
        }
        
        return {
          symbol: symbol.toUpperCase(),
          name: symbol,
          price_usd: coinData.usd,
          price_eur: coinData.eur,
          change_24h: coinData.usd_24h_change,
          market_cap: coinData.usd_market_cap
        };
      })
    };

    cacheCrypto(symbols, cryptoData);
    
    return {
      ...cryptoData,
      source: 'api',
      cached: false
    };
    */

  } catch (error) {
    console.error('Error fetching crypto data:', error);
    
    // Return mock data as fallback
    const mockData = generateMockCrypto(symbolArray);
    return {
      ...mockData,
      source: 'fallback',
      cached: false,
      error: error.message
    };
  }
};

/**
 * Generate mock crypto data for demo purposes
 * @param {Array} symbols - Array of cryptocurrency symbols
 * @returns {Object} - Mock crypto data
 */
const generateMockCrypto = (symbols) => {
  const cryptoNames = {
    btc: 'Bitcoin',
    eth: 'Ethereum',
    doge: 'Dogecoin',
    ada: 'Cardano',
    sol: 'Solana',
    dot: 'Polkadot',
    link: 'Chainlink',
    uni: 'Uniswap',
    bnb: 'Binance Coin',
    xrp: 'Ripple'
  };

  const currencies = symbols.map(symbol => {
    const basePrice = Math.random() * 50000 + 1000;
    const change24h = (Math.random() - 0.5) * 20; // -10% to +10%
    const currentPrice = basePrice * (1 + change24h / 100);
    
    return {
      symbol: symbol.toUpperCase(),
      name: cryptoNames[symbol] || symbol,
      price_usd: currentPrice.toFixed(2),
      price_eur: (currentPrice * 0.85).toFixed(2), // Approximate EUR conversion
      change_24h: change24h.toFixed(2),
      market_cap: (currentPrice * (Math.random() * 1000000 + 100000)).toFixed(0)
    };
  });

  return {
    timestamp: new Date().toISOString(),
    currencies
  };
};

/**
 * Format crypto data for terminal display
 * @param {Object} cryptoData - Crypto data
 * @returns {string} - Formatted crypto string
 */
export const formatCryptoForTerminal = (cryptoData) => {
  const { currencies, source } = cryptoData;
  
  let output = `
╔══════════════════════════════════════════════════════════════╗
║                    CRYPTOCURRENCY PRICES                     ║
╠══════════════════════════════════════════════════════════════╣`;

  currencies.forEach(currency => {
    const changeColor = parseFloat(currency.change_24h) >= 0 ? 'retro-light-green' : 'retro-red';
    const changeSymbol = parseFloat(currency.change_24h) >= 0 ? '+' : '';
    
    output += `
║ ${currency.symbol.padEnd(8)} | ${currency.name.padEnd(12)} | $${currency.price_usd.padStart(10)} | ${changeSymbol}${currency.change_24h}%${' '.repeat(6 - currency.change_24h.toString().length)} ║`;
  });

  output += `
╠══════════════════════════════════════════════════════════════╣
║ Data Source: ${source}${' '.repeat(40 - source.length)}║
║ Last Updated: ${new Date(cryptoData.timestamp).toLocaleTimeString()}${' '.repeat(25)}║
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