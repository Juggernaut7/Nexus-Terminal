/**
 * Theme Constants
 * Centralized color palette and styling definitions
 */

export const COLORS = {
  // Primary RetroSynth Colors
  GREEN: '#00ff41',
  DARK_GREEN: '#003b00',
  LIGHT_GREEN: '#39ff14',
  CYAN: '#00ffff',
  BLUE: '#0080ff',
  PURPLE: '#8000ff',
  RED: '#ff0040',
  YELLOW: '#ffff00',
  
  // Grayscale
  BLACK: '#000000',
  DARK_GRAY: '#1a1a1a',
  GRAY: '#333333',
  LIGHT_GRAY: '#666666',
  
  // Semantic Colors
  SUCCESS: '#39ff14',
  WARNING: '#ffff00',
  ERROR: '#ff0040',
  INFO: '#00ffff'
};

export const FONTS = {
  TERMINAL: ['Courier New', 'monospace'],
  MATRIX: ['Orbitron', 'monospace']
};

export const ANIMATIONS = {
  BLINK: 'blink 1s infinite',
  GLITCH: 'glitch 0.3s ease-in-out',
  SCANLINE: 'scanline 10s linear infinite',
  MATRIX_RAIN: 'matrix-rain 20s linear infinite'
};

export const SHADOWS = {
  GLOW: '0 0 10px currentColor',
  GLOW_STRONG: '0 0 20px currentColor, 0 0 30px currentColor',
  TERMINAL: '0 0 20px rgba(0, 255, 65, 0.3), inset 0 0 20px rgba(0, 255, 65, 0.1)'
};

export const Z_INDEX = {
  MATRIX_RAIN: -2,
  PARTICLES: 0,
  TERMINAL_CONTAINER: 1,
  TERMINAL_WINDOW: 100,
  TERMINAL_ELEMENTS: 101,
  SCANLINES: 10
}; 