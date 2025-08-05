/**
 * News API Service
 * Uses NewsAPI for news headlines
 * Implements client-side sentiment analysis
 * Includes caching with localStorage for standalone functionality
 */

const NEWS_API_KEY = 'YOUR_API_KEY'; // Replace with actual API key
const NEWS_BASE_URL = 'https://newsapi.org/v2';
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

/**
 * Simple client-side sentiment analysis
 * @param {string} text - Text to analyze
 * @returns {Object} - Sentiment analysis result
 */
const analyzeSentiment = (text) => {
  const positiveWords = [
    'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'brilliant',
    'positive', 'success', 'growth', 'profit', 'gain', 'rise', 'increase',
    'innovation', 'breakthrough', 'advance', 'improve', 'better', 'best',
    'win', 'victory', 'achievement', 'milestone', 'record', 'high'
  ];

  const negativeWords = [
    'bad', 'terrible', 'awful', 'horrible', 'disaster', 'crisis', 'crash',
    'negative', 'loss', 'decline', 'fall', 'drop', 'decrease', 'fail',
    'problem', 'issue', 'concern', 'worry', 'fear', 'risk', 'danger',
    'defeat', 'loss', 'failure', 'error', 'mistake', 'low'
  ];

  const words = text.toLowerCase().split(/\s+/);
  let positiveCount = 0;
  let negativeCount = 0;

  words.forEach(word => {
    if (positiveWords.includes(word)) {
      positiveCount++;
    }
    if (negativeWords.includes(word)) {
      negativeCount++;
    }
  });

  const total = words.length;
  const positiveScore = positiveCount / total;
  const negativeScore = negativeCount / total;

  if (positiveScore > negativeScore && positiveScore > 0.05) {
    return { sentiment: 'POSITIVE', score: positiveScore, confidence: 'high' };
  } else if (negativeScore > positiveScore && negativeScore > 0.05) {
    return { sentiment: 'NEGATIVE', score: negativeScore, confidence: 'high' };
  } else {
    return { sentiment: 'NEUTRAL', score: Math.max(positiveScore, negativeScore), confidence: 'low' };
  }
};

/**
 * Get cached news data
 * @param {string} category - News category
 * @returns {Object|null} - Cached news data or null
 */
const getCachedNews = (category) => {
  try {
    const cacheKey = `news_${category.toLowerCase()}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const data = JSON.parse(cached);
      const now = Date.now();
      
      // Check if cache is still valid
      if (now - data.timestamp < CACHE_DURATION) {
        return data.news;
      }
    }
  } catch (error) {
    console.error('Error reading cached news:', error);
  }
  return null;
};

/**
 * Cache news data
 * @param {string} category - News category
 * @param {Object} newsData - News data to cache
 */
const cacheNews = (category, newsData) => {
  try {
    const cacheKey = `news_${category.toLowerCase()}`;
    const cacheData = {
      news: newsData,
      timestamp: Date.now()
    };
    localStorage.setItem(cacheKey, JSON.stringify(cacheData));
  } catch (error) {
    console.error('Error caching news data:', error);
  }
};

/**
 * Fetch news headlines
 * @param {string} category - News category (e.g., "technology", "business", "general")
 * @param {number} count - Number of headlines to fetch (default: 5)
 * @returns {Promise<Object>} - News data with sentiment analysis
 */
export const fetchNews = async (category = 'technology', count = 5) => {
  // Check cache first
  const cached = getCachedNews(category);
  if (cached) {
    return {
      ...cached,
      source: 'cache',
      cached: true
    };
  }

  try {
    // For demo purposes, return mock data
    const mockData = generateMockNews(category, count);
    cacheNews(category, mockData);
    return {
      ...mockData,
      source: 'mock',
      cached: false
    };

    // Uncomment below for real API usage
    /*
    const response = await fetch(
      `${NEWS_BASE_URL}/top-headlines?country=us&category=${category}&pageSize=${count}&apiKey=${NEWS_API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`News API error: ${response.status}`);
    }

    const data = await response.json();
    
    const newsData = {
      category: category,
      timestamp: new Date().toISOString(),
      articles: data.articles.map(article => {
        const sentiment = analyzeSentiment(article.title + ' ' + (article.description || ''));
        return {
          title: article.title,
          description: article.description,
          url: article.url,
          source: article.source.name,
          publishedAt: article.publishedAt,
          sentiment: sentiment.sentiment,
          sentimentScore: sentiment.score,
          confidence: sentiment.confidence
        };
      })
    };

    cacheNews(category, newsData);
    
    return {
      ...newsData,
      source: 'api',
      cached: false
    };
    */

  } catch (error) {
    console.error('Error fetching news:', error);
    
    // Return mock data as fallback
    const mockData = generateMockNews(category, count);
    return {
      ...mockData,
      source: 'fallback',
      cached: false,
      error: error.message
    };
  }
};

/**
 * Generate mock news data for demo purposes
 * @param {string} category - News category
 * @param {number} count - Number of headlines
 * @returns {Object} - Mock news data
 */
const generateMockNews = (category, count) => {
  const mockArticles = {
    technology: [
      {
        title: "AI Breakthrough: New Model Achieves Human-Level Understanding",
        description: "Researchers develop revolutionary AI model that demonstrates unprecedented cognitive capabilities.",
        sentiment: "POSITIVE"
      },
      {
        title: "Major Tech Company Faces Data Breach Crisis",
        description: "Millions of user records compromised in sophisticated cyber attack.",
        sentiment: "NEGATIVE"
      },
      {
        title: "Quantum Computing Milestone Reached",
        description: "Scientists achieve quantum supremacy in computational problem solving.",
        sentiment: "POSITIVE"
      },
      {
        title: "Social Media Platform Introduces New Privacy Features",
        description: "Enhanced user control and data protection measures implemented.",
        sentiment: "POSITIVE"
      },
      {
        title: "Tech Startup Secures Record Funding Round",
        description: "Innovative company receives unprecedented investment for growth.",
        sentiment: "POSITIVE"
      }
    ],
    business: [
      {
        title: "Stock Market Reaches All-Time High",
        description: "Major indices surge to record levels amid economic optimism.",
        sentiment: "POSITIVE"
      },
      {
        title: "Company Announces Major Layoffs",
        description: "Thousands of employees affected by restructuring plan.",
        sentiment: "NEGATIVE"
      },
      {
        title: "New Economic Policy Boosts Growth",
        description: "Government measures lead to significant economic improvement.",
        sentiment: "POSITIVE"
      },
      {
        title: "Global Supply Chain Crisis Deepens",
        description: "Manufacturing delays and shortages impact multiple industries.",
        sentiment: "NEGATIVE"
      },
      {
        title: "Renewable Energy Investment Soars",
        description: "Record funding flows into sustainable energy projects.",
        sentiment: "POSITIVE"
      }
    ],
    general: [
      {
        title: "International Peace Agreement Signed",
        description: "Historic treaty brings end to long-standing conflict.",
        sentiment: "POSITIVE"
      },
      {
        title: "Natural Disaster Devastates Region",
        description: "Communities face destruction and displacement.",
        sentiment: "NEGATIVE"
      },
      {
        title: "Scientific Discovery Promises Medical Breakthrough",
        description: "New treatment shows remarkable results in clinical trials.",
        sentiment: "POSITIVE"
      },
      {
        title: "Environmental Crisis Worsens",
        description: "Climate change impacts accelerate across globe.",
        sentiment: "NEGATIVE"
      },
      {
        title: "Cultural Festival Celebrates Diversity",
        description: "International event promotes unity and understanding.",
        sentiment: "POSITIVE"
      }
    ]
  };

  const articles = mockArticles[category] || mockArticles.general;
  const selectedArticles = articles.slice(0, count).map(article => ({
    ...article,
    url: '#',
    source: 'Demo News',
    publishedAt: new Date().toISOString(),
    sentimentScore: article.sentiment === 'POSITIVE' ? 0.8 : article.sentiment === 'NEGATIVE' ? 0.7 : 0.3,
    confidence: 'high'
  }));

  return {
    category: category,
    timestamp: new Date().toISOString(),
    articles: selectedArticles
  };
};

/**
 * Format news data for terminal display
 * @param {Object} newsData - News data
 * @returns {string} - Formatted news string
 */
export const formatNewsForTerminal = (newsData) => {
  const { category, articles, source } = newsData;
  
  let output = `
╔══════════════════════════════════════════════════════════════╗
║                    NEWS HEADLINES - ${category.toUpperCase()}                    ║
╠══════════════════════════════════════════════════════════════╣`;

  articles.forEach((article, index) => {
    const sentimentColor = article.sentiment === 'POSITIVE' ? 'retro-light-green' : 
                          article.sentiment === 'NEGATIVE' ? 'retro-red' : 'retro-cyan';
    
    output += `
║ [${index + 1}] ${article.sentiment} | ${article.title.substring(0, 50)}${' '.repeat(50 - article.title.substring(0, 50).length)} ║`;
  });

  output += `
╠══════════════════════════════════════════════════════════════╣
║ Data Source: ${source}${' '.repeat(40 - source.length)}║
║ Articles Analyzed: ${articles.length}${' '.repeat(35 - articles.length.toString().length)}║
╚══════════════════════════════════════════════════════════════╝`;

  return output.trim();
};

/**
 * Get available news categories
 * @returns {Array} - Available news categories
 */
export const getNewsCategories = () => {
  return [
    'technology',
    'business',
    'general',
    'science',
    'health',
    'sports',
    'entertainment'
  ];
}; 