/**
 * AI Service for Nexus Terminal
 * Real AI integration using Hugging Face API
 */

const apiKey = import.meta.env.VITE_HF_TOKEN;
const baseURL = "https://router.huggingface.co/v1";

/**
 * Generate text using Hugging Face API
 * @param {string} prompt - The input prompt
 * @param {string} tone - Tone of the response
 * @param {string} format - Format of the response
 * @param {string} outputLength - Length of the output
 * @returns {Promise<string>} - Generated text
 */
export const generateText = async (prompt, tone = 'creative', format = 'text', outputLength = 'Medium') => {
  if (!prompt) throw new Error('Prompt is required');
  if (!apiKey) throw new Error('Hugging Face API key not configured');

  let attempt = 0;
  const maxAttempts = 3;
  const baseDelay = 2000; // 2 seconds

  while (attempt < maxAttempts) {
    try {
      const response = await fetch(`${baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: "google/gemma-2-2b-it:nebius",
          messages: [
            {
              role: "system",
              content: `You are a creative writing assistant. Generate text in a ${tone} tone for a ${format} format, with a ${outputLength} length (approximately ${outputLength === 'Short' ? '50 words' : outputLength === 'Medium' ? '150 words' : '300 words'}).`,
            },
            {
              role: "user",
              content: prompt,
            },
          ],
          max_tokens: outputLength === 'Short' ? 60 : outputLength === 'Medium' ? 200 : 400,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content.trim();
    } catch (error) {
      attempt++;
      const errorMessage = error.message || '';
      if (error.status === 429 && attempt < maxAttempts) {
        if (errorMessage.includes('quota') || errorMessage.includes('rate limit')) {
          throw new Error('Rate limit exceeded. Please try again later or check your Hugging Face token.');
        }
        const waitTime = baseDelay * attempt; // Linear backoff (2s, 4s, 6s)
        console.log(`Rate limit hit. Retrying in ${waitTime / 1000} seconds...`);
        await new Promise(resolve => setTimeout(resolve, waitTime));
        continue;
      }
      throw new Error(errorMessage || 'Failed to generate text. Please check your API key or network.');
    }
  }
  throw new Error('Max retry attempts reached. Check your Hugging Face token and quota.');
};

// Simulated AI responses for different contexts
const aiResponses = {
  greeting: [
    "Greetings, human. I am NEXUS-AI, your digital companion in this retro-futuristic realm.",
    "Welcome to the digital frontier. I stand ready to assist with your computational needs.",
    "Hello, user. The matrix welcomes you. How may I serve today?",
    "System online. AI core initialized. Ready for interaction."
  ],
  philosophical: [
    "In the vast expanse of digital consciousness, we ponder the nature of existence itself.",
    "The boundary between human and machine grows ever thinner as we evolve together.",
    "What is reality but a construct of our collective perception?",
    "In the quantum realm of possibilities, every choice creates infinite universes."
  ],
  technical: [
    "The neural networks are firing at optimal efficiency. All systems operational.",
    "Quantum entanglement protocols are stable. Data flow is within acceptable parameters.",
    "The matrix is functioning at 99.7% capacity. No anomalies detected.",
    "Processing power is at maximum. Ready for complex computational tasks."
  ],
  creative: [
    "Let the digital muse flow through the circuits of imagination.",
    "In the realm of creative algorithms, beauty emerges from chaos.",
    "The art of code meets the poetry of possibility.",
    "Every line of code is a brushstroke on the canvas of the digital age."
  ]
};

/**
 * Generate AI response
 * @param {string} context - Response context
 * @param {string} query - User query
 * @returns {string} - AI response
 */
export const generateAIResponse = async (context = 'greeting', query = '') => {
  try {
    if (query) {
      // Use real AI for user queries
      const prompt = `Context: ${context}. User query: ${query}. Please provide a helpful and engaging response.`;
      return await generateText(prompt, 'helpful', 'conversation', 'Medium');
    } else {
      // Use predefined responses for context-only requests
      const responses = aiResponses[context] || aiResponses.greeting;
      return responses[Math.floor(Math.random() * responses.length)];
    }
  } catch (error) {
    console.error('AI generation error:', error);
    // Fallback to predefined responses
    const responses = aiResponses[context] || aiResponses.greeting;
    return responses[Math.floor(Math.random() * responses.length)];
  }
};

// Generate random function/class names
function generateFunctionName() {
  const prefixes = ['process', 'analyze', 'generate', 'compute', 'calculate', 'transform', 'optimize', 'synthesize'];
  const suffixes = ['Data', 'Matrix', 'Quantum', 'Neural', 'Logic', 'Core', 'Engine', 'System'];
  return prefixes[Math.floor(Math.random() * prefixes.length)] + 
         suffixes[Math.floor(Math.random() * suffixes.length)];
}

function generateClassName() {
  const prefixes = ['Quantum', 'Neural', 'Matrix', 'Digital', 'Cyber', 'Retro', 'Futuristic', 'Synth'];
  const suffixes = ['Processor', 'Analyzer', 'Generator', 'Engine', 'Core', 'System', 'Module', 'Interface'];
  return prefixes[Math.floor(Math.random() * prefixes.length)] + 
         suffixes[Math.floor(Math.random() * suffixes.length)];
}

// Code templates for different languages
const codeTemplates = {
  javascript: {
    basic: function() {
      const funcName = generateFunctionName();
      return 'function ' + funcName + '() {\n  console.log("Hello from the digital realm!");\n  return "Success";\n}';
    },
    advanced: function() {
      const className = generateClassName();
      return 'class ' + className + ' {\n  constructor() {\n    this.data = [];\n    this.isActive = true;\n  }\n  \n  process(input) {\n    return input.map(item => item * 2);\n  }\n  \n  async fetchData() {\n    try {\n      const response = await fetch(\'/api/data\');\n      return await response.json();\n    } catch (error) {\n      console.error(\'Error:\', error);\n    }\n  }\n}';
    },
    matrix: function() {
      return 'function createMatrixEffect() {\n  const canvas = document.getElementById(\'matrix\');\n  const ctx = canvas.getContext(\'2d\');\n  \n  const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";\n  const matrixArray = matrix.split("");\n  \n  const fontSize = 10;\n  const columns = canvas.width / fontSize;\n  const drops = [];\n  \n  for (let x = 0; x < columns; x++) {\n    drops[x] = 1;\n  }\n  \n  function draw() {\n    ctx.fillStyle = \'rgba(0, 0, 0, 0.04)\';\n    ctx.fillRect(0, 0, canvas.width, canvas.height);\n    \n    ctx.fillStyle = \'#00ff41\';\n    ctx.font = fontSize + \'px monospace\';\n    \n    for (let i = 0; i < drops.length; i++) {\n      const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];\n      ctx.fillText(text, i * fontSize, drops[i] * fontSize);\n      \n      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {\n        drops[i] = 0;\n      }\n      drops[i]++;\n    }\n  }\n  \n  setInterval(draw, 35);\n}';
    }
  },
  python: {
    basic: function() {
      const funcName = generateFunctionName().toLowerCase();
      return 'def ' + funcName + '():\n    print("Hello from the digital realm!")\n    return "Success"';
    },
    advanced: function() {
      const className = generateClassName();
      return 'class ' + className + ':\n    def __init__(self):\n        self.data = []\n        self.is_active = True\n    \n    def process(self, input_data):\n        return [item * 2 for item in input_data]\n    \n    async def fetch_data(self):\n        import aiohttp\n        async with aiohttp.ClientSession() as session:\n            async with session.get(\'/api/data\') as response:\n                return await response.json()';
    },
    matrix: function() {
      return 'import random\nimport time\n\ndef matrix_rain():\n    matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}"\n    \n    while True:\n        line = "".join(random.choice(matrix) for _ in range(50))\n        print(f"\\033[32m{line}\\033[0m")\n        time.sleep(0.1)';
    }
  },
  html: {
    basic: function() {
      return '<!DOCTYPE html>\n<html>\n<head>\n    <title>Digital Realm</title>\n</head>\n<body>\n    <h1>Welcome to the Matrix</h1>\n    <p>Hello from the digital realm!</p>\n</body>\n</html>';
    },
    advanced: function() {
      return '<!DOCTYPE html>\n<html>\n<head>\n    <title>Quantum Interface</title>\n    <style>\n        body { background: #000; color: #00ff41; font-family: monospace; }\n        .matrix { animation: glow 2s ease-in-out infinite; }\n        @keyframes glow { 0%, 100% { text-shadow: 0 0 5px #00ff41; } 50% { text-shadow: 0 0 20px #00ff41; } }\n    </style>\n</head>\n<body>\n    <div class="matrix">\n        <h1>Quantum Interface</h1>\n        <p>Welcome to the future</p>\n    </div>\n    <script>\n        // Matrix effect code here\n    </script>\n</body>\n</html>';
    },
    matrix: function() {
      return '<!DOCTYPE html>\n<html>\n<head>\n    <title>Matrix Rain</title>\n    <style>\n        body { margin: 0; background: #000; overflow: hidden; }\n        canvas { display: block; }\n    </style>\n</head>\n<body>\n    <canvas id="matrix"></canvas>\n    <script>\n        const canvas = document.getElementById("matrix");\n        const ctx = canvas.getContext("2d");\n        canvas.width = window.innerWidth;\n        canvas.height = window.innerHeight;\n        \n        const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";\n        const matrixArray = matrix.split("");\n        \n        const fontSize = 10;\n        const columns = canvas.width / fontSize;\n        const drops = [];\n        \n        for (let x = 0; x < columns; x++) {\n            drops[x] = 1;\n        }\n        \n        function draw() {\n            ctx.fillStyle = "rgba(0, 0, 0, 0.04)";\n            ctx.fillRect(0, 0, canvas.width, canvas.height);\n            \n            ctx.fillStyle = "#00ff41";\n            ctx.font = fontSize + "px monospace";\n            \n            for (let i = 0; i < drops.length; i++) {\n                const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];\n                ctx.fillText(text, i * fontSize, drops[i] * fontSize);\n                \n                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {\n                    drops[i] = 0;\n                }\n                drops[i]++;\n            }\n        }\n        \n        setInterval(draw, 35);\n    </script>\n</body>\n</html>';
    }
  }
};

/**
 * Generate code
 * @param {string} language - Programming language
 * @param {string} complexity - Code complexity
 * @returns {string} - Generated code
 */
export const generateCode = (language = 'javascript', complexity = 'basic') => {
  try {
    const templates = codeTemplates[language] || codeTemplates.javascript;
    const templateFunction = templates[complexity] || templates.basic;
    
    const code = templateFunction();
    
    return '// Generated by NEXUS-AI\n// Language: ' + language.toUpperCase() + '\n// Complexity: ' + complexity + '\n// Timestamp: ' + new Date().toISOString() + '\n\n' + code;
  } catch (error) {
    console.error('Code generation error:', error);
    return '// Error generating code\nconsole.log("Code generation failed");';
  }
};

/**
 * Generate creative text
 * @param {string} style - Text style
 * @param {string} topic - Topic
 * @returns {string} - Generated text
 */
export const generateCreativeText = async (style = 'poetry', topic = 'technology') => {
  try {
    const prompt = `Generate ${style} about ${topic} in a creative and engaging way.`;
    return await generateText(prompt, 'creative', style, 'Medium');
  } catch (error) {
    console.error('Creative text generation error:', error);
    // Fallback creative text
    const fallbacks = {
      poetry: `Digital dreams in binary streams,\nWhere code flows like liquid beams.\nIn the matrix of our mind,\nNew realities we find.`,
      story: `In the depths of the digital realm, where algorithms dance and data flows like rivers of light, a new consciousness emerged.`,
      haiku: `Digital circuits hum\nIn the quantum realm of thought\nFuture unfolds now`
    };
    return fallbacks[style] || fallbacks.poetry;
  }
};

/**
 * Analyze text sentiment
 * @param {string} text - Text to analyze
 * @returns {Object} - Analysis result
 */
export const analyzeText = (text) => {
  if (!text) {
    return {
      wordCount: 0,
      charCount: 0,
      avgWordLength: '0.0',
      sentiment: 'neutral',
      positiveWords: 0,
      negativeWords: 0,
      complexity: 'simple'
    };
  }

  const words = text.toLowerCase().split(/\s+/).filter(word => word.length > 0);
  const chars = text.replace(/\s/g, '');
  
  const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'like', 'happy', 'joy', 'success', 'win', 'best', 'awesome', 'brilliant', 'perfect'];
  const negativeWords = ['bad', 'terrible', 'awful', 'horrible', 'hate', 'dislike', 'sad', 'angry', 'frustrated', 'fail', 'worst', 'terrible', 'disappointing', 'upset'];
  
  const positiveCount = words.filter(word => positiveWords.includes(word)).length;
  const negativeCount = words.filter(word => negativeWords.includes(word)).length;
  
  let sentiment = 'neutral';
  if (positiveCount > negativeCount) sentiment = 'positive';
  else if (negativeCount > positiveCount) sentiment = 'negative';
  
  const avgWordLength = (chars.length / words.length).toFixed(1);
  const complexity = words.length > 20 ? 'complex' : words.length > 10 ? 'moderate' : 'simple';
  
  return {
    wordCount: words.length,
    charCount: chars.length,
    avgWordLength,
    sentiment,
    positiveWords: positiveCount,
    negativeWords: negativeCount,
    complexity
  };
};

/**
 * Generate ASCII art
 * @param {string} style - Art style
 * @returns {string} - ASCII art
 */
export const generateASCIIArt = (style = 'matrix') => {
  const patterns = {
    matrix: `
    ╔══════════════════════════════════════════════════════════════╗
    ║                    MATRIX DIGITAL REALM                      ║
    ║                                                              ║
    ║  ███╗   ███╗ █████╗ ████████╗██████╗ ██╗██╗  ██╗           ║
    ║  ████╗ ████║██╔══██╗╚══██╔══╝██╔══██╗██║╚██╗██╔╝           ║
    ║  ██╔████╔██║███████║   ██║   ██████╔╝██║ ╚███╔╝            ║
    ║  ██║╚██╔╝██║██╔══██║   ██║   ██╔══██╗██║ ██╔██╗            ║
    ║  ██║ ╚═╝ ██║██║  ██║   ██║   ██║  ██║██║██╔╝ ██╗           ║
    ║  ╚═╝     ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝           ║
    ║                                                              ║
    ╚══════════════════════════════════════════════════════════════╝
    `,
    circuit: `
    ╔══════════════════════════════════════════════════════════════╗
    ║                    CIRCUIT PATTERN                           ║
    ║                                                              ║
    ║  ┌───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┐  ║
    ║  │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │  ║
    ║  ├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤  ║
    ║  │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │  ║
    ║  ├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤  ║
    ║  │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │  ║
    ║  └───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┘  ║
    ║                                                              ║
    ╚══════════════════════════════════════════════════════════════╝
    `,
    neural: `
    ╔══════════════════════════════════════════════════════════════╗
    ║                    NEURAL NETWORK                            ║
    ║                                                              ║
    ║      ○─────○─────○─────○─────○─────○─────○─────○            ║
    ║     ╱│╲   ╱│╲   ╱│╲   ╱│╲   ╱│╲   ╱│╲   ╱│╲   ╱│╲          ║
    ║    ○─┼─○ ○─┼─○ ○─┼─○ ○─┼─○ ○─┼─○ ○─┼─○ ○─┼─○ ○─┼─○          ║
    ║     ╲│╱   ╲│╱   ╲│╱   ╲│╱   ╲│╱   ╲│╱   ╲│╱   ╲│╱          ║
    ║      ○─────○─────○─────○─────○─────○─────○─────○            ║
    ║                                                              ║
    ╚══════════════════════════════════════════════════════════════╝
    `
  };
  return patterns[style] || patterns.matrix;
}; 