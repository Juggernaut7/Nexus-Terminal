/**
 * Type Definitions
 * Centralized type definitions for the Nexus Terminal
 */

/**
 * @typedef {Object} CommandResult
 * @property {boolean} success - Whether the command executed successfully
 * @property {string} output - The command output text
 * @property {string} type - The type of command (e.g., 'weather', 'crypto', 'ai')
 * @property {Object} [data] - Additional data returned by the command
 */

/**
 * @typedef {Object} ParsedCommand
 * @property {string} command - The command name
 * @property {string[]} args - Command arguments
 * @property {boolean} isValid - Whether the command is valid
 * @property {string} original - Original command string
 */

/**
 * @typedef {Object} TerminalOutput
 * @property {number} id - Unique identifier
 * @property {string} type - Output type (e.g., 'welcome', 'command', 'weather')
 * @property {string} content - Output content
 * @property {boolean} [success] - Whether the command was successful
 * @property {Object} [data] - Additional data
 * @property {string} timestamp - ISO timestamp
 */

/**
 * @typedef {Object} WeatherData
 * @property {string} city - City name
 * @property {number} temperature - Temperature in Celsius
 * @property {string} description - Weather description
 * @property {number} humidity - Humidity percentage
 * @property {number} windSpeed - Wind speed in m/s
 */

/**
 * @typedef {Object} CryptoData
 * @property {string} symbol - Cryptocurrency symbol
 * @property {number} price - Current price in USD
 * @property {number} change24h - 24-hour price change percentage
 * @property {number} marketCap - Market capitalization
 */

/**
 * @typedef {Object} NewsData
 * @property {string} title - News headline
 * @property {string} description - News description
 * @property {string} url - News URL
 * @property {string} publishedAt - Publication date
 * @property {string} sentiment - Sentiment analysis result
 */

/**
 * @typedef {Object} TextAnalysis
 * @property {number} wordCount - Number of words
 * @property {number} charCount - Number of characters
 * @property {string} avgWordLength - Average word length
 * @property {string} sentiment - Sentiment (positive/negative/neutral)
 * @property {number} positiveWords - Count of positive words
 * @property {number} negativeWords - Count of negative words
 * @property {string} complexity - Text complexity level
 */

/**
 * @typedef {Object} AudioConfig
 * @property {boolean} isAudioEnabled - Whether audio is enabled
 * @property {number} volume - Audio volume (0-1)
 */

/**
 * @typedef {Object} ParticleConfig
 * @property {string} type - Particle type (data, energy, hologram, glitch)
 * @property {string} color - Particle color
 * @property {number} size - Particle size
 * @property {number} speed - Particle speed
 * @property {number} life - Particle lifetime
 */ 