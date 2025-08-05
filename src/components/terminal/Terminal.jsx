import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { parseCommand, executeCommand } from '../../lib/utils/commandParser.js';
import { useTypingEffect } from '../../hooks/useTypingEffect.js';
import { useRandomGlitchEffect } from '../../hooks/useGlitchEffect.js';
import { useAudioEffects } from '../../hooks/useAudioEffects.js';
import ParticleSystem from '../effects/ParticleSystem.jsx';

/**
 * Terminal Component
 * The heart of the Nexus Terminal application
 */
const Terminal = () => {
  const [outputs, setOutputs] = useState([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [showParticles, setShowParticles] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  
  const inputRef = useRef(null);
  const terminalRef = useRef(null);
  
  // Custom hooks
  const { triggerGlitch, glitchVariants, controls } = useRandomGlitchEffect(15000, 30000);
  const {
    isAudioEnabled,
    setIsAudioEnabled,
    volume,
    setVolume,
    playTypingSound,
    playCommandSound,
    playErrorSound,
    playSuccessSound,
    playGlitchSound,
    playStatic
  } = useAudioEffects();

  // Welcome message
  useEffect(() => {
    const welcomeMessage = {
      id: Date.now(),
      type: 'welcome',
      content: `
╔══════════════════════════════════════════════════════════════╗
║                NEXUS TERMINAL v2.0.0 - QUANTUM EDITION        ║
║                                                              ║
║  Welcome to the future of data visualization.               ║
║  Type 'help' to see available commands.                     ║
║  Type 'about' to learn more about this system.              ║
║                                                              ║
║  AI Core: ONLINE | Quantum State: STABLE                    ║
║  Ready for input...                                          ║
╚══════════════════════════════════════════════════════════════╝
      `.trim(),
      timestamp: new Date().toISOString()
    };
    
    setOutputs([welcomeMessage]);
  }, []);

  // Auto-scroll to bottom when new output is added
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [outputs]);

  // Focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Sync audio state
  useEffect(() => {
    setIsAudioEnabled(audioEnabled);
  }, [audioEnabled, setIsAudioEnabled]);

  /**
   * Handle command execution
   */
  const handleCommand = async (commandInput) => {
    if (!commandInput.trim()) return;

    // Add command to history
    const newHistory = [...commandHistory, commandInput];
    setCommandHistory(newHistory);
    setHistoryIndex(-1);

    // Add command to output
    const commandOutput = {
      id: Date.now(),
      type: 'command',
      content: `$ ${commandInput}`,
      timestamp: new Date().toISOString()
    };

    setOutputs(prev => [...prev, commandOutput]);
    setIsProcessing(true);

    // Play command sound
    if (audioEnabled) {
      playCommandSound();
    }

    try {
      // Parse and execute command
      const parsedCommand = parseCommand(commandInput);
      const result = await executeCommand(parsedCommand);

      // Add result to output
      const resultOutput = {
        id: Date.now() + 1,
        type: result.type,
        content: result.output,
        success: result.success,
        data: result.data,
        timestamp: new Date().toISOString()
      };

      setOutputs(prev => [...prev, resultOutput]);

      // Play appropriate sound based on result
      if (audioEnabled) {
        if (result.success) {
          playSuccessSound();
        } else {
          playErrorSound();
        }
      }

      // Trigger glitch effect for certain commands
      if (['weather', 'crypto', 'news', 'ai', 'quantum', 'neural', 'hack'].includes(parsedCommand.command)) {
        setTimeout(() => {
          triggerGlitch('mild');
          if (audioEnabled) playGlitchSound();
        }, 500);
      }

      // Special effects for advanced commands
      if (['matrix', 'quantum', 'neural'].includes(parsedCommand.command)) {
        setTimeout(() => {
          if (audioEnabled) playStatic(300);
        }, 1000);
      }

    } catch (error) {
      const errorOutput = {
        id: Date.now() + 1,
        type: 'error',
        content: `Error: ${error.message}`,
        success: false,
        timestamp: new Date().toISOString()
      };
      setOutputs(prev => [...prev, errorOutput]);
      
      if (audioEnabled) {
        playErrorSound();
      }
    } finally {
      setIsProcessing(false);
    }
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isProcessing) {
      handleCommand(input);
      setInput('');
    }
  };

  /**
   * Handle keyboard navigation
   */
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = Math.min(historyIndex + 1, commandHistory.length - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Auto-complete functionality (future enhancement)
    }
  };

  /**
   * Handle input changes with typing sound
   */
  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setInput(newValue);
    
    // Play typing sound for each character
    if (audioEnabled && newValue.length > input.length) {
      playTypingSound();
    }
  };

  /**
   * Toggle particle system
   */
  const toggleParticles = () => {
    setShowParticles(!showParticles);
  };

  /**
   * Toggle audio
   */
  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled);
  };

  /**
   * Render output line
   */
  const renderOutput = (output) => {
    const isTyping = output.type === 'welcome' || output.type === 'command';
    
    return (
      <motion.div
        key={output.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={`output-line ${output.type} ${output.success === false ? 'error' : ''}`}
      >
        <AnimatePresence>
          {isTyping ? (
            <TypingText
              text={output.content}
              speed={30}
              className={`text-retro-green font-terminal whitespace-pre-wrap ${output.type === 'welcome' ? 'text-glow' : ''}`}
            />
          ) : (
            <motion.pre
              className={`font-terminal whitespace-pre-wrap ${
                output.type === 'error' ? 'text-retro-red' :
                output.type === 'weather' ? 'text-retro-cyan' :
                output.type === 'crypto' ? 'text-retro-yellow' :
                output.type === 'news' ? 'text-retro-blue' :
                output.type === 'ai' ? 'text-retro-purple' :
                output.type === 'code' ? 'text-retro-light-green' :
                output.type === 'poetry' ? 'text-retro-cyan' :
                output.type === 'analysis' ? 'text-retro-yellow' :
                output.type === 'art' ? 'text-retro-blue' :
                output.type === 'matrix' ? 'text-retro-red' :
                output.type === 'hack' ? 'text-retro-red' :
                output.type === 'quantum' ? 'text-retro-purple' :
                output.type === 'neural' ? 'text-retro-cyan' :
                output.type === 'diagnostic' ? 'text-retro-yellow' :
                output.type === 'easter' ? 'text-retro-light-green' :
                'text-retro-green'
              }`}
              variants={glitchVariants}
              animate={controls}
            >
              {output.content}
            </motion.pre>
          )}
        </AnimatePresence>
        <div className="text-retro-light-gray text-xs mt-1">
          {new Date(output.timestamp).toLocaleTimeString()}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="terminal-container h-screen w-full crt-screen">
      {/* Matrix Rain Background */}
      <MatrixRain />
      
      {/* Advanced Particle System */}
      {showParticles && <ParticleSystem />}
      
      {/* Scanlines Effect */}
      <div className="scanlines" />
      
      {/* Terminal Window */}
      <div className="terminal-window h-full flex flex-col" style={{ backgroundColor: 'rgba(0, 0, 0, 0.9)', border: '2px solid #00ff41' }}>
        {/* Terminal Header */}
        <div className="terminal-header flex justify-between items-center mb-4 p-2 border-b border-retro-green" style={{ backgroundColor: 'rgba(26, 26, 26, 0.95)' }}>
          <div className="text-retro-green font-matrix text-lg text-glow">
            NEXUS TERMINAL v2.0.0 - QUANTUM EDITION
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-retro-light-gray text-sm">
              {new Date().toLocaleString()}
            </div>
            <button
              onClick={toggleParticles}
              className="text-retro-cyan hover:text-retro-light-green transition-colors"
              title="Toggle Particle System"
            >
              {showParticles ? '●' : '○'}
            </button>
            <button
              onClick={toggleAudio}
              className="text-retro-cyan hover:text-retro-light-green transition-colors"
              title="Toggle Audio"
            >
              {audioEnabled ? '🔊' : '🔇'}
            </button>
          </div>
        </div>

        {/* Terminal Output */}
        <div 
          ref={terminalRef}
          className="terminal-output flex-1 overflow-y-auto p-4 space-y-2"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.8)' }}
        >
          <AnimatePresence>
            {outputs.map(renderOutput)}
          </AnimatePresence>
          
          {/* Processing indicator */}
          {isProcessing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-retro-yellow font-terminal"
            >
              Processing...
            </motion.div>
          )}
        </div>

        {/* Command Input */}
        <div className="terminal-input-container p-4 border-t border-retro-green" style={{ backgroundColor: 'rgba(26, 26, 26, 0.95)' }}>
          <form onSubmit={handleSubmit} className="flex items-center">
            <span className="text-retro-green font-terminal mr-2">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              disabled={isProcessing}
              className="command-input flex-1 font-terminal text-lg"
              placeholder="Enter command..."
              autoComplete="off"
            />
            <span className="terminal-cursor ml-1">|</span>
          </form>
        </div>
      </div>
    </div>
  );
};

/**
 * Typing Text Component
 * Renders text with typing animation effect
 */
const TypingText = ({ text, speed = 50, className = '' }) => {
  const displayedText = useTypingEffect(text, speed, true);
  
  return (
    <span className={className}>
      {displayedText}
    </span>
  );
};

/**
 * Matrix Rain Background Component
 * Creates the matrix-style falling characters effect
 */
const MatrixRain = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
    const matrixArray = matrix.split("");

    const fontSize = 10;
    const columns = canvas.width / fontSize;
    const drops = [];

    for (let x = 0; x < columns; x++) {
      drops[x] = 1;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff41';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 35);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="matrix-rain"
      style={{ position: 'fixed', top: 0, left: 0, zIndex: -2 }}
    />
  );
};

export default Terminal; 