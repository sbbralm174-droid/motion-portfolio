'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function WorldNavigator({ currentWorld, onNavigate }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const worlds = [
    { 
      id: 0, 
      name: 'Identity', 
      color: '#00ff88',
      icon: 'Δ',
      description: 'Core essence'
    },
    { 
      id: 1, 
      name: 'Skills', 
      color: '#0088ff',
      icon: '⚡',
      description: 'Dynamic abilities'
    },
    { 
      id: 2, 
      name: 'Projects', 
      color: '#ff0088',
      icon: '🌀',
      description: 'Creative portals'
    },
    { 
      id: 3, 
      name: 'Experience', 
      color: '#ffaa00',
      icon: '⏳',
      description: 'Time flow'
    },
    { 
      id: 4, 
      name: 'Contact', 
      color: '#aa00ff',
      icon: '⚡',
      description: 'Digital ritual'
    },
  ];

  const handleWorldClick = (worldId) => {
    onNavigate(worldId);
    setIsExpanded(false);
  };

  return (
    <>
      {/* Compact navigation */}
      <motion.div
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <div className="relative">
          {/* Main navigation circle */}
          <motion.div
            className="flex items-center justify-center bg-black/80 backdrop-blur-xl border border-white/10 rounded-full cursor-pointer relative overflow-hidden group"
            style={{
              width: isExpanded ? '320px' : '60px',
              height: '60px',
            }}
            animate={{
              width: isExpanded ? 320 : 60,
            }}
            transition={{ duration: 0.3, ease: 'backOut' }}
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Current world indicator */}
            <motion.div
              className="absolute left-2 flex items-center justify-center text-2xl font-bold"
              style={{ color: worlds[currentWorld].color }}
              layoutId="worldIcon"
            >
              {worlds[currentWorld].icon}
            </motion.div>

            {/* Current world name (visible when expanded) */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="ml-12 flex-1"
                >
                  <div className="text-left">
                    <div 
                      className="text-sm font-bold tracking-wider"
                      style={{ color: worlds[currentWorld].color }}
                    >
                      {worlds[currentWorld].name}
                    </div>
                    <div className="text-xs text-gray-400">
                      {worlds[currentWorld].description}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Expand indicator */}
            <motion.div
              className="absolute right-3 text-gray-400"
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              ▼
            </motion.div>
          </motion.div>

          {/* Expanded menu */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.9 }}
                className="absolute -top-48 left-1/2 transform -translate-x-1/2 w-64 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl"
              >
                {/* Arrow pointer */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-black/90 rotate-45 border-b border-r border-white/10" />
                
                <div className="space-y-2">
                  {worlds.map((world) => (
                    <motion.button
                      key={world.id}
                      onClick={() => handleWorldClick(world.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all ${
                        currentWorld === world.id 
                          ? 'bg-white/5 border' 
                          : 'hover:bg-white/5'
                      }`}
                      style={{
                        borderColor: currentWorld === world.id ? `${world.color}40` : 'transparent',
                      }}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div 
                        className="text-xl font-bold"
                        style={{ color: world.color }}
                      >
                        {world.icon}
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-medium">{world.name}</div>
                        <div className="text-xs text-gray-400">{world.description}</div>
                      </div>
                      {currentWorld === world.id && (
                        <motion.div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: world.color }}
                          layoutId="activeDot"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        />
                      )}
                    </motion.button>
                  ))}
                </div>

                {/* Progress indicator */}
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>Journey Progress</span>
                    <span>{Math.round(((currentWorld + 1) / worlds.length) * 100)}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentWorld + 1) / worlds.length) * 100}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Mini indicators at bottom */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 flex items-center space-x-2 z-40">
        {worlds.map((world, index) => (
          <motion.button
            key={world.id}
            onClick={() => handleWorldClick(index)}
            className="relative"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <div
              className="w-2 h-2 rounded-full transition-all"
              style={{
                backgroundColor: currentWorld === index ? world.color : '#333',
                opacity: currentWorld === index ? 1 : 0.3,
              }}
            />
            {currentWorld === index && (
              <motion.div
                className="absolute -inset-1 rounded-full border"
                style={{ borderColor: world.color }}
                layoutId="pulseRing"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 0.5 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            )}
          </motion.button>
        ))}
      </div>
    </>
  );
}