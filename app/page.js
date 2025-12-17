'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IdentityWorld from './worlds/identity/IdentityWorld';

import SkillsWorld from './worlds/skills/page';
import ProjectsWorld from './worlds/projects/page';
import ExperienceWorld from './worlds/experience/page';
import ContactWorld from './worlds/contact/page';
import gsap from 'gsap';

import { useWorldTransition } from '@/hooks/useWorldTransition';

// Create a WorldNavigator component inline since we don't have it
function WorldNavigator({ currentWorld, onNavigate }) {
  const worlds = [
    { name: 'Identity', color: '#00ff88' },
    { name: 'Skills', color: '#0088ff' },
    { name: 'Projects', color: '#ff0088' },
    { name: 'Experience', color: '#ffaa00' },
    { name: 'Contact', color: '#aa00ff' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
    >
      <div className="flex items-center space-x-2 bg-black/50 backdrop-blur-md border border-white/10 rounded-full px-4 py-2">
        {worlds.map((world, index) => (
          <motion.button
            key={world.name}
            onClick={() => onNavigate(index)}
            className="px-3 py-1 rounded-full text-sm font-medium transition-all relative"
            style={{
              color: currentWorld === index ? world.color : '#666',
              backgroundColor: currentWorld === index ? `${world.color}15` : 'transparent',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {world.name}
            {currentWorld === index && (
              <motion.div
                className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full"
                style={{ backgroundColor: world.color }}
                layoutId="activeDot"
              />
            )}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

const worlds = [
  { id: 'identity', component: IdentityWorld },
  { id: 'skills', component: SkillsWorld },
  { id: 'projects', component: ProjectsWorld },
  { id: 'experience', component: ExperienceWorld },
  { id: 'contact', component: ContactWorld },
];

export default function Home() {
  const [currentWorld, setCurrentWorld] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const { transitionToWorld, isTransitioning } = useWorldTransition();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleWorldChange = async (index) => {
    if (isTransitioning || index === currentWorld) return;
    
    // Create world transition animation
    const portal = document.createElement('div');
    portal.className = 'fixed inset-0 z-40 bg-black pointer-events-none';
    portal.style.clipPath = `circle(0% at 50% 50%)`;
    document.body.appendChild(portal);

    // Animate portal expansion
    await new Promise(resolve => {
      gsap.to(portal.style, {
        clipPath: 'circle(150% at 50% 50%)',
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
          setCurrentWorld(index);
          resolve();
        },
      });
    });

    // Animate portal contraction
    gsap.to(portal.style, {
      clipPath: 'circle(0% at 50% 50%)',
      duration: 0.8,
      delay: 0.1,
      ease: 'power2.inOut',
      onComplete: () => {
        portal.remove();
      },
    });
  };

  if (!isMounted) {
    return (
      <div className="h-screen w-screen bg-black flex items-center justify-center">
        <motion.div
          className="w-16 h-16 rounded-full border-2 border-cyan-400 border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    );
  }

  const CurrentWorld = worlds[currentWorld].component;

  return (
    <main className="h-screen w-screen relative overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentWorld}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <CurrentWorld />
        </motion.div>
      </AnimatePresence>
      
      <WorldNavigator
        currentWorld={currentWorld}
        onNavigate={handleWorldChange}
      />
    </main>
  );
}