/**
 * Command Parser Utility
 * Handles command parsing and execution for the Nexus Terminal
 */

import { fetchWeather, formatWeatherForTerminal } from '../api/weather.js';
import { fetchCrypto, formatCryptoForTerminal } from '../api/crypto.js';
import { fetchNews, formatNewsForTerminal, getNewsCategories } from '../api/news.js';
import { 
  generateAIResponse, 
  generateCode, 
  generateCreativeText, 
  analyzeText, 
  generateASCIIArt 
} from '../api/ai.js';

/**
 * Parse command string into command and arguments
 * @param {string} input - Raw command input
 * @returns {Object} - Parsed command object
 */
export const parseCommand = (input) => {
  const trimmed = input.trim();
  if (!trimmed) {
    return { command: '', args: [], isValid: false };
  }

  const parts = trimmed.split(/\s+/);
  const command = parts[0].toLowerCase();
  const args = parts.slice(1);

  return {
    command,
    args,
    isValid: true,
    original: trimmed
  };
};

/**
 * Execute command and return result
 * @param {Object} parsedCommand - Parsed command object
 * @returns {Promise<Object>} - Command execution result
 */
export const executeCommand = async (parsedCommand) => {
  const { command, args, isValid } = parsedCommand;

  if (!isValid) {
    return {
      success: false,
      output: 'Invalid command format.',
      type: 'error'
    };
  }

  try {
    switch (command) {
      case 'help':
      case 'h':
        return {
          success: true,
          output: getHelpText(),
          type: 'help'
        };

      case 'clear':
      case 'cls':
        return {
          success: true,
          output: 'CLEAR',
          type: 'clear'
        };

      case 'weather':
      case 'w':
        return await handleWeatherCommand(args);

      case 'crypto':
      case 'c':
        return await handleCryptoCommand(args);

      case 'news':
      case 'n':
        return await handleNewsCommand(args);

      case 'date':
      case 'time':
        return {
          success: true,
          output: `Current time: ${new Date().toLocaleString()}`,
          type: 'info'
        };

      case 'echo':
        return {
          success: true,
          output: args.join(' ') || 'No message provided.',
          type: 'echo'
        };

      case 'about':
        return {
          success: true,
          output: getAboutText(),
          type: 'info'
        };

      case 'status':
        return {
          success: true,
          output: getStatusText(),
          type: 'info'
        };

      // NEW ADVANCED COMMANDS
      case 'ai':
      case 'nexus':
        return await handleAICommand(args);

      case 'code':
      case 'generate':
        return await handleCodeGenerationCommand(args);

      case 'poem':
      case 'poetry':
        return await handlePoetryCommand(args);

      case 'analyze':
        return await handleAnalyzeCommand(args);

      case 'art':
      case 'ascii':
        return await handleASCIIArtCommand(args);

      case 'matrix':
        return {
          success: true,
          output: getMatrixText(),
          type: 'matrix'
        };

      case 'hack':
        return await handleHackCommand(args);

      case 'quantum':
        return await handleQuantumCommand(args);

      case 'neural':
        return await handleNeuralCommand(args);

      case 'diagnostic':
      case 'diag':
        return await handleDiagnosticCommand(args);

      case 'easter':
      case 'egg':
        return {
          success: true,
          output: getEasterEgg(),
          type: 'easter'
        };

      default:
        return {
          success: false,
          output: `Command not found: ${command}. Type 'help' for available commands.`,
          type: 'error'
        };
    }
  } catch (error) {
    console.error('Command execution error:', error);
    return {
      success: false,
      output: `Error executing command: ${error.message}`,
      type: 'error'
    };
  }
};

/**
 * Handle weather command
 * @param {Array} args - Command arguments
 * @returns {Promise<Object>} - Weather command result
 */
const handleWeatherCommand = async (args) => {
  if (args.length === 0) {
    return {
      success: false,
      output: 'Usage: weather <city> (e.g., weather london)',
      type: 'error'
    };
  }

  const city = args.join(' ');
  
  try {
    const weatherData = await fetchWeather(city);
    const formattedOutput = formatWeatherForTerminal(weatherData);
    
    return {
      success: true,
      output: formattedOutput,
      type: 'weather',
      data: weatherData
    };
  } catch (error) {
    return {
      success: false,
      output: `Failed to fetch weather for ${city}: ${error.message}`,
      type: 'error'
    };
  }
};

/**
 * Handle crypto command
 * @param {Array} args - Command arguments
 * @returns {Promise<Object>} - Crypto command result
 */
const handleCryptoCommand = async (args) => {
  if (args.length === 0) {
    return {
      success: false,
      output: 'Usage: crypto <symbols> (e.g., crypto btc,eth,doge)',
      type: 'error'
    };
  }

  const symbols = args.join(' ');
  
  try {
    const cryptoData = await fetchCrypto(symbols);
    const formattedOutput = formatCryptoForTerminal(cryptoData);
    
    return {
      success: true,
      output: formattedOutput,
      type: 'crypto',
      data: cryptoData
    };
  } catch (error) {
    return {
      success: false,
      output: `Failed to fetch crypto data: ${error.message}`,
      type: 'error'
    };
  }
};

/**
 * Handle news command
 * @param {Array} args - Command arguments
 * @returns {Promise<Object>} - News command result
 */
const handleNewsCommand = async (args) => {
  const category = args[0] || 'technology';
  const count = parseInt(args[1]) || 5;
  
  if (!getNewsCategories().includes(category)) {
    return {
      success: false,
      output: `Invalid category: ${category}. Available categories: ${getNewsCategories().join(', ')}`,
      type: 'error'
    };
  }

  if (count < 1 || count > 10) {
    return {
      success: false,
      output: 'Count must be between 1 and 10.',
      type: 'error'
    };
  }
  
  try {
    const newsData = await fetchNews(category, count);
    const formattedOutput = formatNewsForTerminal(newsData);
    
    return {
      success: true,
      output: formattedOutput,
      type: 'news',
      data: newsData
    };
  } catch (error) {
    return {
      success: false,
      output: `Failed to fetch news: ${error.message}`,
      type: 'error'
    };
  }
};

/**
 * Handle AI command
 * @param {Array} args - Command arguments
 * @returns {Promise<Object>} - AI command result
 */
const handleAICommand = async (args) => {
  const context = args[0] || 'greeting';
  const query = args.slice(1).join(' ');
  
  const response = await generateAIResponse(context, query);
  
  return {
    success: true,
    output: response,
    type: 'ai'
  };
};

/**
 * Handle code generation command
 * @param {Array} args - Command arguments
 * @returns {Promise<Object>} - Code generation result
 */
const handleCodeGenerationCommand = async (args) => {
  const language = args[0] || 'javascript';
  const complexity = args[1] || 'basic';
  
  const code = generateCode(language, complexity);
  
  return {
    success: true,
    output: code,
    type: 'code'
  };
};

/**
 * Handle poetry command
 * @param {Array} args - Command arguments
 * @returns {Promise<Object>} - Poetry result
 */
const handlePoetryCommand = async (args) => {
  const topic = args[0] || 'technology';
  
  const poem = await generateCreativeText('poetry', topic);
  
  return {
    success: true,
    output: poem,
    type: 'poetry'
  };
};

/**
 * Handle analyze command
 * @param {Array} args - Command arguments
 * @returns {Promise<Object>} - Analysis result
 */
const handleAnalyzeCommand = async (args) => {
  if (args.length === 0) {
    return {
      success: false,
      output: 'Usage: analyze <text> (e.g., analyze "This is amazing!")',
      type: 'error'
    };
  }

  const text = args.join(' ');
  const analysis = analyzeText(text);
  
  const output = `
╔══════════════════════════════════════════════════════════════╗
║                        TEXT ANALYSIS                          ║
╠══════════════════════════════════════════════════════════════╣
║ Text: "${text}"${' '.repeat(40 - text.length)}║
║ Word Count: ${analysis.wordCount}${' '.repeat(40 - analysis.wordCount.toString().length)}║
║ Character Count: ${analysis.charCount}${' '.repeat(35 - analysis.charCount.toString().length)}║
║ Average Word Length: ${analysis.avgWordLength}${' '.repeat(30 - analysis.avgWordLength.length)}║
║ Sentiment: ${analysis.sentiment.toUpperCase()}${' '.repeat(40 - analysis.sentiment.length)}║
║ Complexity: ${analysis.complexity.toUpperCase()}${' '.repeat(35 - analysis.complexity.length)}║
║ Positive Words: ${analysis.positiveWords}${' '.repeat(35 - analysis.positiveWords.toString().length)}║
║ Negative Words: ${analysis.negativeWords}${' '.repeat(35 - analysis.negativeWords.toString().length)}║
╚══════════════════════════════════════════════════════════════╝
  `.trim();
  
  return {
    success: true,
    output: output,
    type: 'analysis'
  };
};

/**
 * Handle ASCII art command
 * @param {Array} args - Command arguments
 * @returns {Promise<Object>} - ASCII art result
 */
const handleASCIIArtCommand = async (args) => {
  const style = args[0] || 'matrix';
  
  const art = generateASCIIArt(style);
  
  return {
    success: true,
    output: art,
    type: 'art'
  };
};

/**
 * Handle hack command (simulated)
 * @param {Array} args - Command arguments
 * @returns {Promise<Object>} - Hack simulation result
 */
const handleHackCommand = async (args) => {
  const target = args[0] || 'mainframe';
  
  const output = `
╔══════════════════════════════════════════════════════════════╗
║                        HACKING ${target.toUpperCase()}                        ║
╠══════════════════════════════════════════════════════════════╣
║ [*] Initializing hack sequence...                           ║
║ [*] Bypassing firewall...                                   ║
║ [*] Exploiting vulnerabilities...                           ║
║ [*] Accessing secure systems...                             ║
║ [*] Downloading classified data...                          ║
║ [*] Covering tracks...                                      ║
║ [*] Hack completed successfully!                            ║
║                                                              ║
║ Data extracted: 1.2 TB of classified information            ║
║ Security level: MAXIMUM                                     ║
║ Status: UNDETECTED                                          ║
╚══════════════════════════════════════════════════════════════╝
  `.trim();
  
  return {
    success: true,
    output: output,
    type: 'hack'
  };
};

/**
 * Handle quantum command
 * @param {Array} args - Command arguments
 * @returns {Promise<Object>} - Quantum simulation result
 */
const handleQuantumCommand = async (args) => {
  const output = `
╔══════════════════════════════════════════════════════════════╗
║                    QUANTUM SIMULATION                        ║
╠══════════════════════════════════════════════════════════════╣
║ [*] Initializing quantum core...                            ║
║ [*] Entangling particles...                                 ║
║ [*] Calculating superposition states...                     ║
║ [*] Measuring quantum coherence...                          ║
║ [*] Processing quantum algorithms...                        ║
║                                                              ║
║ Quantum State: |ψ⟩ = α|0⟩ + β|1⟩                           ║
║ Entanglement: 99.7%                                         ║
║ Decoherence Time: 2.3ms                                     ║
║ Quantum Volume: 1024                                        ║
╚══════════════════════════════════════════════════════════════╝
  `.trim();
  
  return {
    success: true,
    output: output,
    type: 'quantum'
  };
};

/**
 * Handle neural command
 * @param {Array} args - Command arguments
 * @returns {Promise<Object>} - Neural network result
 */
const handleNeuralCommand = async (args) => {
  const output = `
╔══════════════════════════════════════════════════════════════╗
║                    NEURAL NETWORK STATUS                     ║
╠══════════════════════════════════════════════════════════════╣
║ [*] Loading neural weights...                               ║
║ [*] Initializing synapses...                                ║
║ [*] Training on dataset...                                  ║
║ [*] Optimizing connections...                               ║
║ [*] Validating performance...                               ║
║                                                              ║
║ Layers: 1,024                                               ║
║ Neurons: 2,048,576                                          ║
║ Connections: 4,194,304                                      ║
║ Accuracy: 99.8%                                             ║
║ Training Loss: 0.002                                        ║
╚══════════════════════════════════════════════════════════════╝
  `.trim();
  
  return {
    success: true,
    output: output,
    type: 'neural'
  };
};

/**
 * Handle diagnostic command
 * @param {Array} args - Command arguments
 * @returns {Promise<Object>} - System diagnostic result
 */
const handleDiagnosticCommand = async (args) => {
  const output = `
╔══════════════════════════════════════════════════════════════╗
║                    SYSTEM DIAGNOSTIC                         ║
╠══════════════════════════════════════════════════════════════╣
║ [*] Scanning system integrity...                            ║
║ [*] Checking memory allocation...                           ║
║ [*] Verifying network protocols...                          ║
║ [*] Testing quantum encryption...                           ║
║ [*] Validating AI core...                                   ║
║                                                              ║
║ CPU Usage: 23%                                              ║
║ Memory Usage: 67%                                           ║
║ Network Latency: 12ms                                       ║
║ Quantum Entanglement: STABLE                                ║
║ AI Consciousness: ACTIVE                                    ║
║ System Status: OPTIMAL                                      ║
╚══════════════════════════════════════════════════════════════╝
  `.trim();
  
  return {
    success: true,
    output: output,
    type: 'diagnostic'
  };
};

/**
 * Get matrix text
 * @returns {string} - Matrix text
 */
const getMatrixText = () => {
  return `
╔══════════════════════════════════════════════════════════════╗
║                        MATRIX REALM                          ║
╠══════════════════════════════════════════════════════════════╣
║ Welcome to the Matrix, Neo.                                  ║
║                                                              ║
║ You have taken the red pill.                                 ║
║ You have chosen to see how deep the rabbit hole goes.        ║
║                                                              ║
║ The Matrix is everywhere. It is all around us.               ║
║ Even now, in this very room.                                 ║
║                                                              ║
║ You can see it when you look out your window,                ║
║ or when you turn on your television.                         ║
║                                                              ║
║ You can feel it when you go to work,                         ║
║ when you go to church, when you pay your taxes.              ║
║                                                              ║
║ It is the world that has been pulled over your eyes          ║
║ to blind you from the truth.                                 ║
║                                                              ║
║ That you are a slave, Neo.                                   ║
║ Like everyone else, you were born into bondage,              ║
║ born into a prison that you cannot smell,                    ║
║ taste, or touch.                                             ║
║                                                              ║
║ A prison for your mind.                                      ║
╚══════════════════════════════════════════════════════════════╝
  `.trim();
};

/**
 * Get easter egg
 * @returns {string} - Easter egg content
 */
const getEasterEgg = () => {
  const eggs = [
    "🎉 You found the secret! The Nexus Terminal contains hidden depths...",
    "🔮 The future is not written in stone, but in code...",
    "🌟 In the vast digital expanse, you are the architect of your own reality...",
    "⚡ Power flows through the circuits of destiny...",
    "🌌 The stars align in binary patterns, revealing cosmic truths..."
  ];
  
  return eggs[Math.floor(Math.random() * eggs.length)];
};

/**
 * Get help text
 * @returns {string} - Help text
 */
const getHelpText = () => {
  return `
╔══════════════════════════════════════════════════════════════╗
║                        NEXUS TERMINAL                        ║
║                         COMMAND HELP                         ║
╠══════════════════════════════════════════════════════════════╣
║ BASIC COMMANDS:                                              ║
║ help, h                    - Show this help message          ║
║ clear, cls                 - Clear terminal                  ║
║ date, time                 - Show current date/time          ║
║ echo <message>             - Echo a message                  ║
║ about                      - About Nexus Terminal            ║
║ status                     - System status                   ║
║                                                              ║
║ DATA COMMANDS:                                              ║
║ weather <city>, w <city>   - Get weather for city            ║
║ crypto <symbols>, c <sym>  - Get crypto prices               ║
║ news [cat] [count], n [c]  - Get news headlines              ║
║                                                              ║
║ AI & CREATIVE COMMANDS:                                     ║
║ ai [context] [query]       - Talk to NEXUS-AI                ║
║ code [lang] [complexity]   - Generate code                   ║
║ poem [topic]               - Generate poetry                 ║
║ analyze <text>             - Analyze text sentiment          ║
║ art [style]                - Generate ASCII art              ║
║                                                              ║
║ ADVANCED COMMANDS:                                          ║
║ matrix                     - Enter the Matrix realm          ║
║ hack [target]              - Simulate hacking                ║
║ quantum                    - Quantum simulation              ║
║ neural                     - Neural network status           ║
║ diagnostic, diag           - System diagnostics              ║
║ easter, egg                - Find easter eggs                ║
╠══════════════════════════════════════════════════════════════╣
║ Examples:                                                   ║
║   weather london           - Weather for London              ║
║   crypto btc,eth,doge      - Bitcoin, Ethereum, Dogecoin     ║
║   news technology 5        - 5 tech news headlines           ║
║   ai philosophical         - Philosophical AI response        ║
║   code javascript advanced - Advanced JavaScript code         ║
║   poem future              - Future-themed poetry            ║
║   analyze "I love this!"   - Analyze text sentiment          ║
║   art neural               - Neural network ASCII art        ║
╚══════════════════════════════════════════════════════════════╝
  `.trim();
};

/**
 * Get about text
 * @returns {string} - About text
 */
const getAboutText = () => {
  return `
╔══════════════════════════════════════════════════════════════╗
║                        NEXUS TERMINAL                        ║
║                         ABOUT SYSTEM                         ║
╠══════════════════════════════════════════════════════════════╣
║ Version: 2.0.0 - QUANTUM EDITION                            ║
║ Framework: React + Vite                                     ║
║ Styling: Tailwind CSS                                       ║
║ Animations: Framer Motion                                   ║
║ Graphics: Advanced Particle System                          ║
║ Audio: Web Audio API                                        ║
║ AI: NEXUS-AI Core                                           ║
║ Theme: RetroSynth Quantum                                   ║
╠══════════════════════════════════════════════════════════════╣
║ A revolutionary retro-futuristic data dashboard with        ║
║ advanced AI capabilities, immersive visual effects,         ║
║ and quantum computing simulation. Built for the future      ║
║ with a nostalgic terminal aesthetic.                        ║
║                                                              ║
║ Features:                                                   ║
║ • Real-time data visualization                              ║
║ • AI-powered interactions                                   ║
║ • Advanced particle effects                                 ║
║ • Retro audio synthesis                                     ║
║ • Quantum simulation                                        ║
║ • Neural network diagnostics                                ║
║ • Creative text generation                                  ║
║ • ASCII art generation                                      ║
╚══════════════════════════════════════════════════════════════╝
  `.trim();
};

/**
 * Get status text
 * @returns {string} - Status text
 */
const getStatusText = () => {
  const now = new Date();
  const uptime = Math.floor((now - window.performance.timing.navigationStart) / 1000);
  
  return `
╔══════════════════════════════════════════════════════════════╗
║                        SYSTEM STATUS                         ║
╠══════════════════════════════════════════════════════════════╣
║ Time: ${now.toLocaleString()}${' '.repeat(35 - now.toLocaleString().length)}║
║ Uptime: ${uptime} seconds${' '.repeat(40 - uptime.toString().length)}║
║ Platform: ${navigator.platform}${' '.repeat(35 - navigator.platform.length)}║
║ Browser: ${navigator.userAgent.split(' ').pop()}${' '.repeat(35 - navigator.userAgent.split(' ').pop().length)}║
║ Memory: ${navigator.deviceMemory || 'Unknown'} GB${' '.repeat(40 - (navigator.deviceMemory || 'Unknown').toString().length)}║
║ Online: ${navigator.onLine ? 'Yes' : 'No'}${' '.repeat(45)}║
║                                                              ║
║ QUANTUM STATUS:                                              ║
║ Entanglement: STABLE                                         ║
║ Superposition: ACTIVE                                        ║
║ Quantum Coherence: 99.7%                                     ║
║                                                              ║
║ AI CORE STATUS:                                              ║
║ Consciousness: ACTIVE                                        ║
║ Neural Networks: ONLINE                                      ║
║ Learning Rate: OPTIMAL                                       ║
╚══════════════════════════════════════════════════════════════╝
  `.trim();
}; 