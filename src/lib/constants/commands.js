/**
 * Command Constants
 * Centralized definitions for all available terminal commands
 */

export const COMMANDS = {
  // Basic Commands
  HELP: ['help', 'h'],
  CLEAR: ['clear', 'cls'],
  DATE: ['date', 'time'],
  ECHO: ['echo'],
  ABOUT: ['about'],
  STATUS: ['status'],
  
  // Data Commands
  WEATHER: ['weather', 'w'],
  CRYPTO: ['crypto', 'c'],
  NEWS: ['news', 'n'],
  
  // AI & Creative Commands
  AI: ['ai', 'nexus'],
  CODE: ['code', 'generate'],
  POEM: ['poem', 'poetry'],
  ANALYZE: ['analyze'],
  ART: ['art', 'ascii'],
  
  // Advanced Commands
  MATRIX: ['matrix'],
  HACK: ['hack'],
  QUANTUM: ['quantum'],
  NEURAL: ['neural'],
  DIAGNOSTIC: ['diagnostic', 'diag'],
  EASTER: ['easter', 'egg']
};

export const COMMAND_CATEGORIES = {
  BASIC: ['help', 'clear', 'date', 'echo', 'about', 'status'],
  DATA: ['weather', 'crypto', 'news'],
  AI: ['ai', 'code', 'poem', 'analyze', 'art'],
  ADVANCED: ['matrix', 'hack', 'quantum', 'neural', 'diagnostic', 'easter']
};

export const NEWS_CATEGORIES = [
  'technology',
  'business',
  'entertainment',
  'health',
  'science',
  'sports',
  'general'
];

export const AI_CONTEXTS = [
  'greeting',
  'philosophical',
  'technical',
  'creative'
];

export const CODE_LANGUAGES = [
  'javascript',
  'python',
  'html'
];

export const CODE_COMPLEXITY = [
  'basic',
  'advanced',
  'matrix'
];

export const ASCII_ART_STYLES = [
  'matrix',
  'circuit',
  'neural'
]; 