'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

const contactMethods = [
  {
    id: 'email',
    name: 'Digital Echo',
    description: 'Send a resonant message through the void',
    action: 'Compose Echo',
    color: '#00ff88',
    icon: '✉️',
    delay: 0.1,
    particleCount: 150,
    ritual: 'typewriter',
  },
  {
    id: 'linkedin',
    name: 'Network Pulse',
    description: 'Connect through professional synapses',
    action: 'Initiate Pulse',
    color: '#0077b5',
    icon: '🔗',
    delay: 0.3,
    particleCount: 200,
    ritual: 'ripple',
  },
  {
    id: 'github',
    name: 'Code Repository',
    description: 'Explore the source of creation',
    action: 'Access Source',
    color: '#f5f5f5',
    icon: '💻',
    delay: 0.5,
    particleCount: 250,
    ritual: 'fractal',
  },
  {
    id: 'dribbble',
    name: 'Visual Flow',
    description: 'Witness the motion of ideas',
    action: 'Observe Flow',
    color: '#ea4c89',
    icon: '🎨',
    delay: 0.7,
    particleCount: 180,
    ritual: 'spiral',
  },
];

function RitualAnimation({ type, color, isActive }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isActive || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    let animationId;
    let time = 0;

    // Create particles based on ritual type
    const createParticles = () => {
      particles = [];
      const count = 200;

      for (let i = 0; i < count; i++) {
        particles.push({
          x: canvas.width / 2,
          y: canvas.height / 2,
          vx: 0,
          vy: 0,
          life: 1,
          decay: Math.random() * 0.02 + 0.005,
          size: Math.random() * 3 + 1,
          angle: Math.random() * Math.PI * 2,
          distance: 0,
          speed: Math.random() * 0.5 + 0.1,
        });
      }
    };

    const updateParticles = () => {
      time += 0.016;

      particles.forEach((p, i) => {
        p.life -= p.decay;

        if (p.life <= 0) {
          p.life = 1;
          p.x = canvas.width / 2;
          p.y = canvas.height / 2;
          p.distance = 0;
          p.angle = Math.random() * Math.PI * 2;
        }

        // Different behaviors based on ritual type
        switch (type) {
          case 'typewriter':
            p.distance += p.speed;
            p.x = canvas.width / 2 + Math.cos(p.angle) * p.distance;
            p.y = canvas.height / 2 + Math.sin(p.angle) * p.distance;
            p.vx = Math.cos(p.angle) * 2;
            p.vy = Math.sin(p.angle) * 2;
            break;

          case 'ripple':
            p.distance += p.speed;
            const ripple = Math.sin(time * 2 + i * 0.1) * 20;
            p.x = canvas.width / 2 + Math.cos(p.angle) * (p.distance + ripple);
            p.y = canvas.height / 2 + Math.sin(p.angle) * (p.distance + ripple);
            break;

          case 'fractal':
            p.angle += Math.sin(time + i) * 0.05;
            p.distance += Math.sin(time + i) * 0.5;
            p.x = canvas.width / 2 + Math.cos(p.angle) * p.distance;
            p.y = canvas.height / 2 + Math.sin(p.angle) * p.distance;
            break;

          case 'spiral':
            p.angle += 0.05;
            p.distance += p.speed * 0.5;
            p.x = canvas.width / 2 + Math.cos(p.angle) * p.distance;
            p.y = canvas.height / 2 + Math.sin(p.angle) * p.distance;
            break;
        }
      });
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        const alpha = p.life * 0.7;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = color + Math.floor(alpha * 255).toString(16).padStart(2, '0');
        ctx.fill();

        // Draw trail
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 2, p.y - p.vy * 2);
        ctx.strokeStyle = color + Math.floor(alpha * 128).toString(16).padStart(2, '0');
        ctx.lineWidth = p.size * 0.5;
        ctx.stroke();
      });
    };

    const animate = () => {
      updateParticles();
      drawParticles();
      animationId = requestAnimationFrame(animate);
    };

    createParticles();
    animate();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [type, color, isActive]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
    />
  );
}

function ContactMethod({ method, index, onActivate, isActive }) {
  const methodRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleActivate = () => {
    onActivate(method.id);
    
    // Create particle explosion
    if (methodRef.current) {
      const particles = [];
      const container = methodRef.current;
      const rect = container.getBoundingClientRect();
      
      for (let i = 0; i < method.particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute rounded-full pointer-events-none';
        particle.style.width = `${Math.random() * 4 + 2}px`;
        particle.style.height = particle.style.width;
        particle.style.backgroundColor = method.color;
        particle.style.left = `${rect.width / 2}px`;
        particle.style.top = `${rect.height / 2}px`;
        
        container.appendChild(particle);
        particles.push(particle);
        
        // Animate particle explosion
        gsap.to(particle, {
          x: () => (Math.random() - 0.5) * 200,
          y: () => (Math.random() - 0.5) * 200,
          opacity: 0,
          duration: Math.random() * 1 + 1,
          ease: 'power2.out',
          onComplete: () => particle.remove(),
        });
      }
    }
  };

  const handleInteraction = () => {
    switch (method.id) {
      case 'email':
        window.location.href = 'mailto:hello@example.com';
        break;
      case 'linkedin':
        window.open('https://linkedin.com/in/example', '_blank');
        break;
      case 'github':
        window.open('https://github.com/example', '_blank');
        break;
      case 'dribbble':
        window.open('https://dribbble.com/example', '_blank');
        break;
      default:
        break;
    }
  };

  return (
    <motion.div
      ref={methodRef}
      className="relative"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: method.delay }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="relative rounded-2xl overflow-hidden border-2 backdrop-blur-md cursor-pointer"
        style={{
          borderColor: isActive ? method.color : `${method.color}40`,
          backgroundColor: `${method.color}10`,
        }}
        animate={{
          boxShadow: isActive
            ? `0 0 60px ${method.color}, inset 0 0 30px ${method.color}20`
            : isHovered
            ? `0 0 30px ${method.color}40, inset 0 0 15px ${method.color}10`
            : `0 0 15px ${method.color}20`,
        }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={handleActivate}
      >
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="text-4xl">{method.icon}</div>
            <motion.div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: method.color }}
              animate={{
                scale: isActive ? [1, 1.5, 1] : 1,
                opacity: isActive ? [1, 0.5, 1] : 1,
              }}
              transition={{
                duration: 2,
                repeat: isActive ? Infinity : 0,
              }}
            />
          </div>
          
          <h3 className="text-2xl font-bold mb-2">{method.name}</h3>
          <p className="text-gray-400 mb-6">{method.description}</p>
          
          <motion.button
            className="px-6 py-3 rounded-full font-medium transition-all"
            style={{
              backgroundColor: method.color,
              color: '#000',
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              handleInteraction();
            }}
          >
            {method.action}
          </motion.button>
        </div>

        {/* Active state overlay */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              className="absolute inset-0"
              style={{ backgroundColor: `${method.color}20` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      {/* Connection lines when active */}
      <AnimatePresence>
        {isActive && (
          <>
            <motion.div
              className="absolute top-1/2 left-full w-16 h-1"
              style={{ backgroundColor: method.color }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.2 }}
            />
            <motion.div
              className="absolute top-1/2 -right-16 w-16 h-1 rotate-45 origin-left"
              style={{ backgroundColor: method.color }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.3 }}
            />
            <motion.div
              className="absolute top-1/2 -right-16 w-16 h-1 -rotate-45 origin-left"
              style={{ backgroundColor: method.color }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4 }}
            />
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ContactReveal({ activeMethod }) {
  const [revealed, setRevealed] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const method = contactMethods.find(m => m.id === activeMethod);

  useEffect(() => {
    if (!method || !revealed) return;

    const fullText = `Initiating ${method.name.toLowerCase()} ritual...\n\nChannel open.\nAwaiting your signal to transcend the digital boundary.`;
    const interval = setInterval(() => {
      setCharIndex(prev => {
        if (prev >= fullText.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [method, revealed]);

  if (!method) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setRevealed(true)}
    >
      <div className="absolute inset-0" style={{ backgroundColor: `${method.color}05` }} />
      
      <motion.div
        className="relative max-w-2xl w-full bg-black/90 backdrop-blur-xl border rounded-3xl overflow-hidden"
        style={{ borderColor: method.color }}
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 25 }}
      >
        {/* Animated header */}
        <div className="p-8 border-b" style={{ borderColor: `${method.color}30` }}>
          <div className="flex items-center space-x-4 mb-4">
            <div className="text-4xl">{method.icon}</div>
            <div>
              <h2 className="text-3xl font-bold" style={{ color: method.color }}>
                {method.name}
              </h2>
              <p className="text-gray-400">Contact Ritual</p>
            </div>
          </div>
        </div>

        {/* Typewriter effect content */}
        <div className="p-8 min-h-64">
          <div className="font-mono text-lg">
            {method.description.substring(0, charIndex)}
            <motion.span
              className="ml-1 inline-block w-2 h-6"
              style={{ backgroundColor: method.color }}
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
            />
          </div>

          {/* Progress indicator */}
          <div className="mt-8">
            <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
              <span>Ritual Progress</span>
              <span>{Math.min(100, Math.floor((charIndex / 100) * 100))}%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: method.color }}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (charIndex / 100) * 100)}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Action buttons */}
          {charIndex >= method.description.length && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 flex space-x-4"
            >
              <motion.button
                className="px-6 py-3 rounded-full font-medium flex-1"
                style={{
                  backgroundColor: method.color,
                  color: '#000',
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  switch (method.id) {
                    case 'email':
                      window.location.href = 'mailto:hello@example.com';
                      break;
                    case 'linkedin':
                      window.open('https://linkedin.com/in/example', '_blank');
                      break;
                    case 'github':
                      window.open('https://github.com/example', '_blank');
                      break;
                    case 'dribbble':
                      window.open('https://dribbble.com/example', '_blank');
                      break;
                  }
                }}
              >
                Complete Ritual
              </motion.button>
              
              <motion.button
                className="px-6 py-3 rounded-full font-medium border flex-1"
                style={{
                  borderColor: method.color,
                  color: method.color,
                }}
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: `${method.color}20`
                }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setRevealed(false);
                  setCharIndex(0);
                }}
              >
                Return
              </motion.button>
            </motion.div>
          )}
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                backgroundColor: method.color,
                width: Math.random() * 4 + 1,
                height: Math.random() * 4 + 1,
              }}
              animate={{
                x: [0, (Math.random() - 0.5) * 100],
                y: [0, (Math.random() - 0.5) * 100],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: Math.random() * 2 + 1,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Close button */}
      <motion.button
        className="absolute top-8 right-8 text-2xl z-10 bg-black/50 rounded-full w-12 h-12 flex items-center justify-center hover:bg-black/80 transition-colors"
        style={{ color: method.color }}
        whileHover={{ rotate: 90 }}
        onClick={(e) => {
          e.stopPropagation();
          setRevealed(false);
          setCharIndex(0);
        }}
      >
        ×
      </motion.button>
    </motion.div>
  );
}

export default function ContactWorld() {
  const [activeMethod, setActiveMethod] = useState(null);
  const [isRitualActive, setIsRitualActive] = useState(false);
  const centerCircleRef = useRef(null);

  const handleMethodActivate = (methodId) => {
    setActiveMethod(methodId);
    setIsRitualActive(true);
    
    // Animate center circle
    if (centerCircleRef.current) {
      gsap.to(centerCircleRef.current, {
        scale: 1.2,
        duration: 0.5,
        ease: 'back.out(1.7)',
      });
    }
  };

  const handleRitualComplete = () => {
    setIsRitualActive(false);
    setActiveMethod(null);
    
    if (centerCircleRef.current) {
      gsap.to(centerCircleRef.current, {
        scale: 1,
        duration: 0.5,
        ease: 'power2.out',
      });
    }
  };

  const activeContact = contactMethods.find(m => m.id === activeMethod);

  return (
    <>
      <div className="h-screen w-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden relative">
        {/* Background ritual animation */}
        {activeContact && (
          <RitualAnimation
            type={activeContact.ritual}
            color={activeContact.color}
            isActive={isRitualActive}
          />
        )}

        {/* Central ritual circle */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            ref={centerCircleRef}
            className="relative"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <div className="w-64 h-64 rounded-full border-2 border-gray-800 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full border-2 border-gray-700 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border-2 border-gray-600 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl mb-2">⚡</div>
                    <div className="text-sm text-gray-500">Contact Core</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Orbiting elements */}
            {contactMethods.map((method, index) => {
              const angle = (index / contactMethods.length) * Math.PI * 2;
              const radius = 200;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.div
                  key={method.id}
                  className="absolute"
                  style={{
                    x,
                    y,
                  }}
                  animate={{
                    rotate: -360,
                    scale: activeMethod === method.id ? [1, 1.1, 1] : 1,
                  }}
                  transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: 'linear',
                    scale: {
                      duration: 2,
                      repeat: Infinity,
                    },
                  }}
                >
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: method.color }}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Contact methods grid */}
        <div className="absolute inset-0 grid grid-cols-2 gap-8 p-8">
          {contactMethods.map((method, index) => (
            <div
              key={method.id}
              className={`
                ${index === 0 ? 'items-end justify-end' : ''}
                ${index === 1 ? 'items-end justify-start' : ''}
                ${index === 2 ? 'items-start justify-end' : ''}
                ${index === 3 ? 'items-start justify-start' : ''}
                flex
              `}
            >
              <div className="max-w-md">
                <ContactMethod
                  method={method}
                  index={index}
                  onActivate={handleMethodActivate}
                  isActive={activeMethod === method.id}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Central instruction */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center"
        >
          <p className="text-gray-500 text-sm">
            Activate a contact ritual to transcend the digital boundary
          </p>
          <p className="text-gray-400 text-xs mt-1">
            Each interaction is a unique ceremonial experience
          </p>
        </motion.div>

        {/* Ritual status */}
        <AnimatePresence>
          {isRitualActive && activeContact && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute top-8 left-1/2 transform -translate-x-1/2 text-center"
            >
              <div className="flex items-center space-x-3 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full border"
                style={{ borderColor: activeContact.color }}
              >
                <div className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: activeContact.color }}
                />
                <span className="text-sm" style={{ color: activeContact.color }}>
                  {activeContact.name} ritual active
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Contact reveal overlay */}
      <AnimatePresence>
        {isRitualActive && activeMethod && (
          <ContactReveal
            activeMethod={activeMethod}
            onComplete={handleRitualComplete}
          />
        )}
      </AnimatePresence>
    </>
  );
}