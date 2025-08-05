import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook for retro audio effects
 * Creates authentic terminal sounds and ambient audio
 */
export const useAudioEffects = () => {
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [volume, setVolume] = useState(0.3);
  const audioContextRef = useRef(null);
  const gainNodeRef = useRef(null);

  // Initialize Web Audio API
  useEffect(() => {
    if (typeof window !== 'undefined' && window.AudioContext) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      gainNodeRef.current = audioContextRef.current.createGain();
      gainNodeRef.current.connect(audioContextRef.current.destination);
      gainNodeRef.current.gain.value = volume;
    }
  }, []);

  // Update volume
  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = volume;
    }
  }, [volume]);

  /**
   * Generate a retro beep sound
   * @param {number} frequency - Frequency in Hz (default: 800)
   * @param {number} duration - Duration in milliseconds (default: 100)
   * @param {string} type - Wave type: 'sine', 'square', 'sawtooth', 'triangle'
   */
  const playBeep = (frequency = 800, duration = 100, type = 'square') => {
    if (!isAudioEnabled || !audioContextRef.current) return;

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(gainNodeRef.current);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    // Create envelope
    const now = audioContextRef.current.currentTime;
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration / 1000);

    oscillator.start(now);
    oscillator.stop(now + duration / 1000);
  };

  /**
   * Play typing sound effect
   */
  const playTypingSound = () => {
    const frequencies = [600, 800, 1000, 1200];
    const randomFreq = frequencies[Math.floor(Math.random() * frequencies.length)];
    playBeep(randomFreq, 50, 'square');
  };

  /**
   * Play command execution sound
   */
  const playCommandSound = () => {
    playBeep(1000, 150, 'sawtooth');
    setTimeout(() => playBeep(1200, 100, 'sawtooth'), 100);
  };

  /**
   * Play error sound
   */
  const playErrorSound = () => {
    playBeep(200, 300, 'sawtooth');
    setTimeout(() => playBeep(150, 200, 'sawtooth'), 150);
  };

  /**
   * Play success sound
   */
  const playSuccessSound = () => {
    playBeep(800, 100, 'sine');
    setTimeout(() => playBeep(1000, 100, 'sine'), 100);
    setTimeout(() => playBeep(1200, 200, 'sine'), 200);
  };

  /**
   * Play glitch sound effect
   */
  const playGlitchSound = () => {
    const glitchFrequencies = [100, 300, 500, 800, 1200];
    glitchFrequencies.forEach((freq, index) => {
      setTimeout(() => {
        playBeep(freq, 50, 'square');
      }, index * 30);
    });
  };

  /**
   * Generate static noise
   * @param {number} duration - Duration in milliseconds
   */
  const playStatic = (duration = 200) => {
    if (!isAudioEnabled || !audioContextRef.current) return;

    const bufferSize = audioContextRef.current.sampleRate * (duration / 1000);
    const buffer = audioContextRef.current.createBuffer(1, bufferSize, audioContextRef.current.sampleRate);
    const output = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = audioContextRef.current.createBufferSource();
    const gainNode = audioContextRef.current.createGain();

    whiteNoise.buffer = buffer;
    whiteNoise.connect(gainNode);
    gainNode.connect(gainNodeRef.current);
    gainNode.gain.value = 0.1;

    whiteNoise.start();
    whiteNoise.stop(audioContextRef.current.currentTime + duration / 1000);
  };

  /**
   * Play ambient background hum
   */
  const playAmbientHum = () => {
    if (!isAudioEnabled || !audioContextRef.current) return;

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(gainNodeRef.current);

    oscillator.frequency.value = 60; // Low hum
    oscillator.type = 'sine';

    gainNode.gain.value = 0.05; // Very quiet

    oscillator.start();
    return { oscillator, gainNode };
  };

  return {
    isAudioEnabled,
    setIsAudioEnabled,
    volume,
    setVolume,
    playBeep,
    playTypingSound,
    playCommandSound,
    playErrorSound,
    playSuccessSound,
    playGlitchSound,
    playStatic,
    playAmbientHum
  };
}; 