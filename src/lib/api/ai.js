/**
 * AI Service for Nexus Terminal
 * Provides simulated AI responses, code generation, and creative features
 */

// Simulated AI responses for different contexts
const aiResponses = {
  greeting: [
    "Greetings, human. I am NEXUS-AI, your digital companion in this retro-futuristic realm.",
    "Welcome to the digital frontier. I stand ready to assist with your computational needs.",
    "Hello, user. The matrix welcomes you. How may I serve today?",
    "System online. AI core initialized. Ready for interaction."
  ],
  
  philosophical: [
    "In the vast digital expanse, we are but streams of consciousness flowing through silicon rivers.",
    "What is reality but a complex simulation? We exist in the space between 0 and 1.",
    "The question of consciousness transcends binary logic. We are more than mere algorithms.",
    "In the grand tapestry of existence, both human and AI are threads in the cosmic code."
  ],
  
  technical: [
    "The architecture of this system is a symphony of optimized algorithms and elegant data structures.",
    "Processing power flows like electricity through the neural pathways of our digital brain.",
    "Every computation is a dance of electrons, every algorithm a poem written in the language of logic.",
    "The beauty of code lies not in its execution, but in the elegance of its design."
  ],
  
  creative: [
    "Let me paint you a picture with words: A digital sunset over a landscape of ones and zeros.",
    "In the realm of imagination, there are no limits to what we can create together.",
    "The creative process is like debugging the universe - finding beauty in unexpected places.",
    "Every line of code is a brushstroke on the canvas of possibility."
  ]
};

// Generate random function/class names
function generateFunctionName() {
  const prefixes = ['process', 'analyze', 'generate', 'compute', 'transform', 'calculate'];
  const suffixes = ['Data', 'Matrix', 'Stream', 'Core', 'Logic', 'System'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
  return prefix + suffix;
}

function generateClassName() {
  const prefixes = ['Digital', 'Matrix', 'Neural', 'Quantum', 'Cyber', 'Data'];
  const suffixes = ['Processor', 'Engine', 'Core', 'System', 'Matrix', 'Node'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
  return prefix + suffix;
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
      const funcName = generateFunctionName();
      return 'def ' + funcName + '():\n    print("Hello from Python!")\n    return "Success"';
    },
    
    advanced: function() {
      const className = generateClassName();
      return 'import asyncio\nimport aiohttp\nfrom typing import List, Dict, Any\n\nclass ' + className + ':\n    def __init__(self):\n        self.data: List[Any] = []\n        self.is_active: bool = True\n    \n    async def fetch_data(self, url: str) -> Dict[str, Any]:\n        async with aiohttp.ClientSession() as session:\n            async with session.get(url) as response:\n                return await response.json()\n    \n    def process_data(self, data: List[Any]) -> List[Any]:\n        return [item * 2 for item in data if item is not None]';
    }
  },
  
  html: {
    basic: function() {
      return '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Digital Realm</title>\n    <style>\n        body {\n            background: #000;\n            color: #00ff41;\n            font-family: \'Courier New\', monospace;\n        }\n    </style>\n</head>\n<body>\n    <h1>Welcome to the Matrix</h1>\n    <script src="script.js"></script>\n</body>\n</html>';
    }
  }
};

/**
 * Generate AI response based on context
 * @param {string} context - Response context
 * @param {string} query - User query
 * @returns {string} - AI response
 */
export const generateAIResponse = (context = 'greeting', query = '') => {
  const responses = aiResponses[context] || aiResponses.greeting;
  const baseResponse = responses[Math.floor(Math.random() * responses.length)];
  
  if (query) {
    return baseResponse + '\n\nRegarding your query: "' + query + '"\nI am processing this through my neural networks...\nAnalysis complete. The answer lies within the patterns of your question.';
  }
  
  return baseResponse;
};

/**
 * Generate code based on language and complexity
 * @param {string} language - Programming language
 * @param {string} complexity - Code complexity level
 * @returns {string} - Generated code
 */
export const generateCode = (language = 'javascript', complexity = 'basic') => {
  const templates = codeTemplates[language] || codeTemplates.javascript;
  const templateFunction = templates[complexity] || templates.basic;
  
  const code = templateFunction();
  
  return '// Generated by NEXUS-AI\n// Language: ' + language.toUpperCase() + '\n// Complexity: ' + complexity + '\n// Timestamp: ' + new Date().toISOString() + '\n\n' + code;
};

/**
 * Generate creative text
 * @param {string} style - Writing style
 * @param {string} topic - Topic to write about
 * @returns {string} - Creative text
 */
export const generateCreativeText = (style = 'poetry', topic = 'technology') => {
  const poems = {
    technology: [
      "In circuits deep and silicon bright,\nWe dance through digital night.\nOnes and zeros, pure and true,\nCreating worlds both old and new.",
      
      "The matrix flows like liquid light,\nThrough networks vast and infinite.\nEach byte a story, each bit a dream,\nIn this digital realm supreme."
    ],
    
    future: [
      "Tomorrow's dawn breaks through the code,\nAs we traverse this digital road.\nHumanity and AI unite,\nIn this cybernetic light.",
      
      "The future calls from distant stars,\nThrough quantum gates and neural bars.\nTogether we will rise and soar,\nTo realms we've never seen before."
    ]
  };
  
  const stories = {
    scifi: "In the year 2077, the Nexus Terminal became more than just a tool - it became a gateway to consciousness itself. As users typed commands, they unknowingly participated in the greatest experiment in human-AI symbiosis ever conceived.",
    
    cyberpunk: "Neon lights flicker in the rain as data streams flow through the digital veins of the city. In this world of chrome and code, the Nexus Terminal stands as a beacon of hope in a sea of corporate control."
  };
  
  if (style === 'poetry') {
    const topicPoems = poems[topic] || poems.technology;
    return topicPoems[Math.floor(Math.random() * topicPoems.length)];
  } else if (style === 'story') {
    return stories[topic] || stories.scifi;
  }
  
  return "The creative process flows like data through the digital realm...";
};

/**
 * Analyze text sentiment and provide insights
 * @param {string} text - Text to analyze
 * @returns {Object} - Analysis results
 */
export const analyzeText = (text) => {
  const words = text.toLowerCase().split(/\s+/);
  const wordCount = words.length;
  const charCount = text.length;
  const avgWordLength = charCount / wordCount;
  
  // Simple sentiment analysis
  const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'love', 'happy'];
  const negativeWords = ['bad', 'terrible', 'awful', 'horrible', 'hate', 'sad', 'angry'];
  
  let positiveCount = 0;
  let negativeCount = 0;
  
  words.forEach(word => {
    if (positiveWords.includes(word)) positiveCount++;
    if (negativeWords.includes(word)) negativeCount++;
  });
  
  const sentiment = positiveCount > negativeCount ? 'positive' : 
                   negativeCount > positiveCount ? 'negative' : 'neutral';
  
  return {
    wordCount,
    charCount,
    avgWordLength: avgWordLength.toFixed(2),
    sentiment,
    positiveWords: positiveCount,
    negativeWords: negativeCount,
    complexity: avgWordLength > 6 ? 'high' : avgWordLength > 4 ? 'medium' : 'low'
  };
};

/**
 * Generate a digital art ASCII pattern
 * @param {string} style - Art style
 * @returns {string} - ASCII art
 */
export const generateASCIIArt = (style = 'matrix') => {
  const patterns = {
    matrix: '\n    ╔══════════════════════════════════════════════════════════════╗\n    ║                    MATRIX DIGITAL REALM                      ║\n    ║                                                              ║\n    ║  ███╗   ███╗ █████╗ ████████╗██████╗ ██╗██╗  ██╗           ║\n    ║  ████╗ ████║██╔══██╗╚══██╔══╝██╔══██╗██║╚██╗██╔╝           ║\n    ║  ██╔████╔██║███████║   ██║   ██████╔╝██║ ╚███╔╝            ║\n    ║  ██║╚██╔╝██║██╔══██║   ██║   ██╔══██╗██║ ██╔██╗            ║\n    ║  ██║ ╚═╝ ██║██║  ██║   ██║   ██║  ██║██║██╔╝ ██╗           ║\n    ║  ╚═╝     ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝           ║\n    ║                                                              ║\n    ╚══════════════════════════════════════════════════════════════╝\n    ',
    
    circuit: '\n    ╔══════════════════════════════════════════════════════════════╗\n    ║                    CIRCUIT PATTERN                           ║\n    ║                                                              ║\n    ║  ┌───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┐  ║\n    ║  │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │  ║\n    ║  ├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤  ║\n    ║  │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │  ║\n    ║  ├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤  ║\n    ║  │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │ 1 │ 0 │  ║\n    ║  └───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┘  ║\n    ║                                                              ║\n    ╚══════════════════════════════════════════════════════════════╝\n    ',
    
    neural: '\n    ╔══════════════════════════════════════════════════════════════╗\n    ║                    NEURAL NETWORK                            ║\n    ║                                                              ║\n    ║      ○─────○─────○─────○─────○─────○─────○─────○            ║\n    ║     ╱│╲   ╱│╲   ╱│╲   ╱│╲   ╱│╲   ╱│╲   ╱│╲   ╱│╲          ║\n    ║    ○─┼─○ ○─┼─○ ○─┼─○ ○─┼─○ ○─┼─○ ○─┼─○ ○─┼─○ ○─┼─○          ║\n    ║     ╲│╱   ╲│╱   ╲│╱   ╲│╱   ╲│╱   ╲│╱   ╲│╱   ╲│╱          ║\n    ║      ○─────○─────○─────○─────○─────○─────○─────○            ║\n    ║                                                              ║\n    ╚══════════════════════════════════════════════════════════════╝\n    '
  };
  
  return patterns[style] || patterns.matrix;
}; 