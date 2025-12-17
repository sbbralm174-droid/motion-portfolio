'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

export default function AudioContext() {
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const audioDataRef = useRef(new Uint8Array(128));
  const animationRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [frequencyData, setFrequencyData] = useState(Array(64).fill(0));
  const [currentTrack, setCurrentTrack] = useState(0);

  const ambientTracks = [
    {
      name: 'Digital Aurora',
      color: '#00ff88',
      description: 'Glitching synth waves',
      bpm: 85,
    },
    {
      name: 'Quantum Pulse',
      color: '#0088ff',
      description: 'Pulsating bass frequencies',
      bpm: 95,
    },
    {
      name: 'Neural Drift',
      color: '#ff0088',
      description: 'Ambient brainwaves',
      bpm: 70,
    },
    {
      name: 'Cosmic Static',
      color: '#ffaa00',
      description: 'Deep space oscillations',
      bpm: 60,
    },
  ];

  // Generate audio buffer for ambient sound
  const generateAudioBuffer = useCallback((context, trackIndex = 0) => {
    const sampleRate = context.sampleRate;
    const duration = 30; // seconds
    const buffer = context.createBuffer(2, sampleRate * duration, sampleRate);
    
    const track = ambientTracks[trackIndex];
    const baseFrequency = 65.41 * Math.pow(2, trackIndex); // C2 and up
    
    for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      
      for (let i = 0; i < channelData.length; i++) {
        const time = i / sampleRate;
        const bpmTime = (time * track.bpm) / 60;
        
        // Base frequency with harmonics
        let sample = 0;
        for (let harmonic = 1; harmonic <= 8; harmonic++) {
          const harmonicFreq = baseFrequency * harmonic;
          const harmonicVolume = 1 / harmonic;
          const pan = channel === 0 ? -0.3 : 0.3;
          
          sample += Math.sin(2 * Math.PI * harmonicFreq * time) * harmonicVolume;
          
          // Add LFO for movement
          const lfo = Math.sin(2 * Math.PI * 0.5 * time + harmonic) * 0.3;
          sample += lfo * Math.sin(2 * Math.PI * harmonicFreq * 0.99 * time) * harmonicVolume * 0.1;
        }
        
        // Add percussion elements
        const kick = Math.sin(2 * Math.PI * 60 * time) * Math.exp(-time % (60 / track.bpm) * 20) * 0.3;
        const hihat = Math.random() * 0.1 * Math.sin(time * Math.PI * 8);
        
        // Apply envelope
        const envelope = Math.exp(-time % (60 / track.bpm) * 10);
        sample = (sample * 0.3 + kick * 0.4 + hihat * 0.1) * envelope;
        
        // Add some noise
        sample += (Math.random() - 0.5) * 0.02;
        
        channelData[i] = sample * volume;
      }
    }
    
    return buffer;
  }, [ambientTracks, volume]);

  const initializeAudio = useCallback(async () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      
      const context = audioContextRef.current;
      
      // Create analyser
      analyserRef.current = context.createAnalyser();
      analyserRef.current.fftSize = 256;
      analyserRef.current.smoothingTimeConstant = 0.8;
      
      // Generate and play audio
      const buffer = generateAudioBuffer(context, currentTrack);
      sourceRef.current = context.createBufferSource();
      sourceRef.current.buffer = buffer;
      sourceRef.current.loop = true;
      
      // Connect nodes
      const gainNode = context.createGain();
      gainNode.gain.value = volume;
      
      sourceRef.current
        .connect(gainNode)
        .connect(analyserRef.current)
        .connect(context.destination);
      
      sourceRef.current.start();
      setIsPlaying(true);
      
      // Start visualization
      audioDataRef.current = new Uint8Array(analyserRef.current.frequencyBinCount);
      animateVisualizer();
      
    } catch (error) {
      console.error('Audio initialization failed:', error);
    }
  }, [currentTrack, generateAudioBuffer, volume]);

  const stopAudio = useCallback(() => {
    if (sourceRef.current) {
      sourceRef.current.stop();
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    
    setIsPlaying(false);
  }, []);

  const animateVisualizer = () => {
    if (!analyserRef.current || !animationRef.current) return;
    
    const update = () => {
      if (!analyserRef.current) return;
      
      analyserRef.current.getByteFrequencyData(audioDataRef.current);
      
      // Process frequency data for visualization
      const processedData = [];
      const binSize = Math.floor(audioDataRef.current.length / 64);
      
      for (let i = 0; i < 64; i++) {
        let sum = 0;
        for (let j = 0; j < binSize; j++) {
          sum += audioDataRef.current[i * binSize + j];
        }
        processedData.push(sum / binSize / 256);
      }
      
      setFrequencyData(processedData);
      animationRef.current = requestAnimationFrame(update);
    };
    
    animationRef.current = requestAnimationFrame(update);
  };

  const handleToggleAudio = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      initializeAudio();
    }
  };

  const handleTrackChange = (index) => {
    stopAudio();
    setCurrentTrack(index);
    setTimeout(() => {
      if (!isPlaying) return;
      initializeAudio();
    }, 100);
  };

  const handleVolumeChange = (value) => {
    setVolume(value);
    if (audioContextRef.current && sourceRef.current) {
      const gainNode = audioContextRef.current.createGain();
      gainNode.gain.value = value;
      sourceRef.current.disconnect();
      sourceRef.current.connect(gainNode).connect(analyserRef.current);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAudio();
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [stopAudio]);

  return (
    <>
      {/* Audio controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        className="fixed bottom-4 right-4 z-50"
      >
        <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <motion.div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: ambientTracks[currentTrack].color + '20',
                    borderColor: ambientTracks[currentTrack].color,
                  }}
                  animate={{
                    rotate: isPlaying ? 360 : 0,
                    scale: isPlaying ? [1, 1.1, 1] : 1,
                  }}
                  transition={{
                    rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
                    scale: { duration: 2, repeat: Infinity },
                  }}
                >
                  <span className="text-xl">♪</span>
                </motion.div>
                
                {/* Audio waves animation */}
                {isPlaying && (
                  <div className="absolute -inset-2">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="absolute inset-0 rounded-full border"
                        style={{ borderColor: ambientTracks[currentTrack].color }}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.3,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
              
              <div>
                <div className="font-bold" style={{ color: ambientTracks[currentTrack].color }}>
                  {ambientTracks[currentTrack].name}
                </div>
                <div className="text-xs text-gray-400">
                  {ambientTracks[currentTrack].description}
                </div>
              </div>
            </div>
            
            <motion.button
              onClick={handleToggleAudio}
              className="w-12 h-12 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isPlaying ? (
                <span className="text-2xl">⏸️</span>
              ) : (
                <span className="text-2xl">▶️</span>
              )}
            </motion.button>
          </div>
          
          {/* Frequency visualizer */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
              <span>FREQUENCY SPECTRUM</span>
              <span>{ambientTracks[currentTrack].bpm} BPM</span>
            </div>
            
            <div className="flex items-end justify-center h-16 space-x-1">
              {frequencyData.map((value, index) => (
                <motion.div
                  key={index}
                  className="w-2 rounded-t-lg"
                  style={{
                    backgroundColor: ambientTracks[currentTrack].color,
                  }}
                  initial={{ height: 0 }}
                  animate={{ 
                    height: `${value * 100}%`,
                    opacity: 0.5 + value * 0.5,
                  }}
                  transition={{ duration: 0.1 }}
                />
              ))}
            </div>
          </div>
          
          {/* Track selector */}
          <div className="mb-4">
            <div className="text-xs text-gray-400 mb-2">AMBIENT TRACKS</div>
            <div className="flex space-x-2">
              {ambientTracks.map((track, index) => (
                <motion.button
                  key={track.name}
                  onClick={() => handleTrackChange(index)}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${
                    currentTrack === index
                      ? 'border'
                      : 'opacity-50 hover:opacity-100'
                  }`}
                  style={{
                    borderColor: track.color,
                    backgroundColor: currentTrack === index ? `${track.color}15` : 'transparent',
                    color: currentTrack === index ? track.color : '#666',
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {track.name.split(' ')[0]}
                </motion.button>
              ))}
            </div>
          </div>
          
          {/* Volume control */}
          <div>
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
              <span>AMBIENT VOLUME</span>
              <span>{Math.round(volume * 100)}%</span>
            </div>
            
            <div className="relative">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, ${ambientTracks[currentTrack].color} ${volume * 100}%, #333 ${volume * 100}%)`,
                }}
              />
              
              <motion.div
                className="absolute top-1/2 w-4 h-4 rounded-full bg-white"
                style={{
                  left: `${volume * 100}%`,
                  transform: 'translate(-50%, -50%)',
                  backgroundColor: ambientTracks[currentTrack].color,
                }}
                animate={{
                  scale: isPlaying ? [1, 1.2, 1] : 1,
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Audio-reactive background effects */}
      {isPlaying && (
        <div className="fixed inset-0 pointer-events-none z-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                backgroundColor: ambientTracks[currentTrack].color,
                width: 100 + Math.random() * 200,
                height: 100 + Math.random() * 200,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, frequencyData[i % 64] * 0.1, 0],
                scale: [1, 1 + frequencyData[(i + 8) % 64] * 0.5, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}