import { useState, useEffect } from 'react';

/**
 * Custom hook for creating a typing effect animation
 * @param {string} text - The text to type out
 * @param {number} speed - Speed of typing in milliseconds (default: 50)
 * @param {boolean} shouldStart - Whether to start the typing effect
 * @returns {string} - The current displayed text
 */
export const useTypingEffect = (text, speed = 50, shouldStart = true) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!shouldStart || !text) {
      setDisplayedText('');
      setCurrentIndex(0);
      return;
    }

    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, speed);

      return () => clearTimeout(timeout);
    }
  }, [text, speed, shouldStart, currentIndex]);

  // Reset when text changes
  useEffect(() => {
    setDisplayedText('');
    setCurrentIndex(0);
  }, [text]);

  return displayedText;
};

/**
 * Hook for managing typing effect with completion callback
 * @param {string} text - The text to type out
 * @param {number} speed - Speed of typing in milliseconds
 * @param {boolean} shouldStart - Whether to start the typing effect
 * @param {Function} onComplete - Callback when typing is complete
 * @returns {Object} - { displayedText, isComplete }
 */
export const useTypingEffectWithCallback = (text, speed = 50, shouldStart = true, onComplete = null) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!shouldStart || !text) {
      setDisplayedText('');
      setCurrentIndex(0);
      setIsComplete(false);
      return;
    }

    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, speed);

      return () => clearTimeout(timeout);
    } else if (!isComplete) {
      setIsComplete(true);
      if (onComplete) {
        onComplete();
      }
    }
  }, [text, speed, shouldStart, currentIndex, isComplete, onComplete]);

  // Reset when text changes
  useEffect(() => {
    setDisplayedText('');
    setCurrentIndex(0);
    setIsComplete(false);
  }, [text]);

  return { displayedText, isComplete };
}; 