'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

export default function WorldTransition() {
  const transitionRef = useRef(null);
  const particlesRef = useRef([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionProgress, setTransitionProgress] = useState(0);
  const [transitionDirection, setTransitionDirection] = useState(null);

  // Listen for custom transition events
  useEffect(() => {
    const handleBeforeTransition = (e) => {
      const { direction, fromWorld, toWorld } = e.detail;
      setTransitionDirection(direction);
      startTransition(direction, fromWorld, toWorld);
    };

    const handleTransitionProgress = (e) => {
      setTransitionProgress(e.detail.progress);
    };

    window.addEventListener('world:beforeTransition', handleBeforeTransition);
    window.addEventListener('world:transitionProgress', handleTransitionProgress);

    return () => {
      window.removeEventListener('world:beforeTransition', handleBeforeTransition);
      window.removeEventListener('world:transitionProgress', handleTransitionProgress);
    };
  }, []);

  const startTransition = (direction, fromWorld, toWorld) => {
    if (!transitionRef.current) return;
    
    setIsTransitioning(true);
    setTransitionProgress(0);
    
    const container = transitionRef.current;
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // Clear previous particles
    particlesRef.current.forEach(particle => particle.remove());
    particlesRef.current = [];
    
    // Create portal effect
    const portal = document.createElement('div');
    portal.className = 'absolute inset-0 rounded-full';
    portal.style.background = 'radial-gradient(circle, rgba(0,255,136,0.1) 0%, rgba(0,0,0,0) 70%)';
    portal.style.clipPath = 'circle(0% at 50% 50%)';
    container.appendChild(portal);
    
    // Create particles based on direction
    const particleCount = 200;
    const colors = ['#00ff88', '#0088ff', '#ff0088', '#ffaa00', '#aa00ff'];
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full pointer-events-none';
      
      const size = Math.random() * 4 + 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.left = '50%';
      particle.style.top = '50%';
      particle.style.opacity = '0';
      
      container.appendChild(particle);
      particlesRef.current.push(particle);
      
      // Animate particle based on transition direction
      const angle = Math.random() * Math.PI * 2;
      const distance = 200 + Math.random() * 300;
      const duration = 1 + Math.random() * 1;
      const delay = Math.random() * 0.5;
      
      let targetX, targetY;
      switch (direction) {
        case 'next':
          targetX = Math.cos(angle) * distance;
          targetY = Math.sin(angle) * distance;
          break;
        case 'prev':
          targetX = Math.cos(angle) * -distance;
          targetY = Math.sin(angle) * -distance;
          break;
        case 'random':
          targetX = (Math.random() - 0.5) * width;
          targetY = (Math.random() - 0.5) * height;
          break;
        default:
          targetX = Math.cos(angle) * distance;
          targetY = Math.sin(angle) * distance;
      }
      
      // Particle animation
      gsap.to(particle, {
        x: targetX,
        y: targetY,
        opacity: 1,
        duration: duration,
        delay: delay,
        ease: 'power2.out',
      });
      
      gsap.to(particle, {
        opacity: 0,
        duration: 0.5,
        delay: delay + duration * 0.7,
        onComplete: () => {
          particle.remove();
          particlesRef.current = particlesRef.current.filter(p => p !== particle);
        },
      });
    }
    
    // Portal expansion animation
    const portalTimeline = gsap.timeline({
      onUpdate: () => {
        const progress = portalTimeline.progress();
        setTransitionProgress(progress);
        
        // Dispatch progress event
        window.dispatchEvent(new CustomEvent('world:transitionProgress', {
          detail: { progress }
        }));
      },
      onComplete: () => {
        // Portal contraction
        gsap.to(portal.style, {
          clipPath: 'circle(0% at 50% 50%)',
          duration: 0.8,
          delay: 0.1,
          ease: 'power2.inOut',
          onComplete: () => {
            portal.remove();
            setIsTransitioning(false);
            setTransitionDirection(null);
            
            // Dispatch completion event
            window.dispatchEvent(new CustomEvent('world:transitionComplete', {
              detail: { fromWorld, toWorld }
            }));
          },
        });
      },
    });
    
    portalTimeline.to(portal.style, {
      clipPath: 'circle(150% at 50% 50%)',
      duration: 0.8,
      ease: 'power2.inOut',
    });
  };

  // Create a transition trigger function that can be used globally
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.worldTransition = {
        start: (fromWorld, toWorld, direction = 'next') => {
          window.dispatchEvent(new CustomEvent('world:beforeTransition', {
            detail: { direction, fromWorld, toWorld }
          }));
        },
        isTransitioning: () => isTransitioning,
        getProgress: () => transitionProgress,
      };
    }
  }, [isTransitioning, transitionProgress]);

  return (
    <>
      {/* Transition overlay */}
      <div
        ref={transitionRef}
        className="fixed inset-0 pointer-events-none z-40"
        style={{ display: isTransitioning ? 'block' : 'none' }}
      />
      
      {/* Transition UI indicator */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50"
          >
            <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <motion.div
                  className="w-2 h-2 rounded-full bg-cyan-400"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                <span className="text-sm font-medium text-cyan-400">
                  TRANSITIONING {transitionDirection?.toUpperCase() || ''}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: `${transitionProgress * 100}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
                <span className="text-xs text-gray-400 w-8">
                  {Math.round(transitionProgress * 100)}%
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Directional arrows */}
      <AnimatePresence>
        {isTransitioning && transitionDirection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-30"
          >
            {/* Arrow lines emanating from center */}
            {[...Array(12)].map((_, i) => {
              const angle = (i / 12) * Math.PI * 2;
              const length = 100 + Math.sin(Date.now() * 0.001 + i) * 50;
              
              return (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 w-1 h-20 origin-top"
                  style={{
                    backgroundColor: '#00ff88',
                    transform: `translate(-50%, -50%) rotate(${angle}rad) translateY(-${length}px)`,
                  }}
                  animate={{
                    height: [20, 100, 20],
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              );
            })}
            
            {/* Central portal core */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              animate={{
                scale: [1, 1.2, 1],
                rotate: 360,
              }}
              transition={{
                scale: {
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
                rotate: {
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear',
                },
              }}
            >
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-cyan-400 border-t-transparent" />
                <div className="absolute inset-0 rounded-full border-2 border-purple-400 border-b-transparent" />
                <div className="absolute inset-4 rounded-full border border-pink-400" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Audio feedback for transition */}
      {isTransitioning && (
        <div className="fixed inset-0 pointer-events-none z-0">
          {/* Frequency visualization */}
          {[...Array(64)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bottom-0 h-1 bg-gradient-to-t from-cyan-500 to-purple-500"
              style={{
                left: `${(i / 64) * 100}%`,
                width: `${100 / 64}%`,
              }}
              animate={{
                height: [
                  `${Math.sin(Date.now() * 0.001 + i * 0.2) * 100 + 100}px`,
                  `${Math.cos(Date.now() * 0.001 + i * 0.2) * 150 + 150}px`,
                  `${Math.sin(Date.now() * 0.001 + i * 0.2) * 100 + 100}px`,
                ],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.02,
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}