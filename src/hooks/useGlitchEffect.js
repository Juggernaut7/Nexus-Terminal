import { useState, useEffect } from 'react';
import { useAnimation } from 'framer-motion';

/**
 * Custom hook for managing glitch effects
 * @param {number} interval - Interval between glitch effects in milliseconds (default: 15000)
 * @param {number} duration - Duration of glitch effect in milliseconds (default: 300)
 * @returns {Object} - { isGlitching, triggerGlitch, glitchVariants }
 */
export const useGlitchEffect = (interval = 15000, duration = 300) => {
  const [isGlitching, setIsGlitching] = useState(false);
  const controls = useAnimation();

  // Glitch animation variants for Framer Motion
  const glitchVariants = {
    normal: {
      x: 0,
      y: 0,
      filter: 'hue-rotate(0deg)',
      transition: { duration: 0.1 }
    },
    glitch: {
      x: [0, -2, 2, -1, 1, 0],
      y: [0, 1, -1, 2, -2, 0],
      filter: [
        'hue-rotate(0deg)',
        'hue-rotate(90deg)',
        'hue-rotate(180deg)',
        'hue-rotate(270deg)',
        'hue-rotate(0deg)'
      ],
      transition: {
        duration: duration / 1000,
        times: [0, 0.2, 0.4, 0.6, 0.8, 1]
      }
    }
  };

  const triggerGlitch = async () => {
    setIsGlitching(true);
    await controls.start('glitch');
    setIsGlitching(false);
    controls.start('normal');
  };

  // Auto-trigger glitch effect at intervals
  useEffect(() => {
    const intervalId = setInterval(() => {
      triggerGlitch();
    }, interval);

    return () => clearInterval(intervalId);
  }, [interval]);

  return {
    isGlitching,
    triggerGlitch,
    glitchVariants,
    controls
  };
};

/**
 * Hook for random glitch effects with different intensities
 * @param {number} minInterval - Minimum interval between glitches
 * @param {number} maxInterval - Maximum interval between glitches
 * @returns {Object} - { isGlitching, triggerGlitch, glitchVariants, controls }
 */
export const useRandomGlitchEffect = (minInterval = 10000, maxInterval = 30000) => {
  const [isGlitching, setIsGlitching] = useState(false);
  const controls = useAnimation();

  const glitchVariants = {
    normal: {
      x: 0,
      y: 0,
      filter: 'hue-rotate(0deg)',
      transition: { duration: 0.1 }
    },
    glitchMild: {
      x: [0, -1, 1, 0],
      y: [0, 1, -1, 0],
      filter: [
        'hue-rotate(0deg)',
        'hue-rotate(45deg)',
        'hue-rotate(0deg)'
      ],
      transition: {
        duration: 0.2,
        times: [0, 0.5, 1]
      }
    },
    glitchIntense: {
      x: [0, -3, 3, -2, 2, -1, 1, 0],
      y: [0, 2, -2, 3, -3, 1, -1, 0],
      filter: [
        'hue-rotate(0deg)',
        'hue-rotate(90deg)',
        'hue-rotate(180deg)',
        'hue-rotate(270deg)',
        'hue-rotate(0deg)'
      ],
      transition: {
        duration: 0.4,
        times: [0, 0.14, 0.28, 0.42, 0.56, 0.7, 0.84, 1]
      }
    }
  };

  const triggerGlitch = async (intensity = 'mild') => {
    setIsGlitching(true);
    const variant = intensity === 'intense' ? 'glitchIntense' : 'glitchMild';
    await controls.start(variant);
    setIsGlitching(false);
    controls.start('normal');
  };

  // Auto-trigger random glitch effects
  useEffect(() => {
    const scheduleNextGlitch = () => {
      const interval = Math.random() * (maxInterval - minInterval) + minInterval;
      const intensity = Math.random() > 0.7 ? 'intense' : 'mild';
      
      setTimeout(() => {
        triggerGlitch(intensity);
        scheduleNextGlitch();
      }, interval);
    };

    scheduleNextGlitch();
  }, [minInterval, maxInterval]);

  return {
    isGlitching,
    triggerGlitch,
    glitchVariants,
    controls
  };
}; 