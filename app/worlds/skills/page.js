'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const skillsData = [
  {
    id: 1,
    name: 'Motion Engineering',
    color: '#00ff88',
    behavior: 'chaotic',
    description: 'Animations with purpose and personality',
    size: 80,
    speed: 1.5,
  },
  {
    id: 2,
    name: 'React Architecture',
    color: '#0088ff',
    behavior: 'orbital',
    description: 'Scalable, performant component ecosystems',
    size: 70,
    speed: 1,
  },
  {
    id: 3,
    name: 'Creative Code',
    color: '#ff0088',
    behavior: 'pulse',
    description: 'Transforming ideas into interactive art',
    size: 90,
    speed: 2,
  },
  {
    id: 4,
    name: 'Performance Art',
    color: '#ffaa00',
    behavior: 'float',
    description: '60fps experiences that feel magical',
    size: 60,
    speed: 0.8,
  },
  {
    id: 5,
    name: 'UI Physics',
    color: '#aa00ff',
    behavior: 'bounce',
    description: 'Interactions with weight and momentum',
    size: 75,
    speed: 1.2,
  },
];

function SkillParticle({ skill, index }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [velocity, setVelocity] = useState({
    x: (Math.random() - 0.5) * skill.speed,
    y: (Math.random() - 0.5) * skill.speed,
  });
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const updatePosition = () => {
      setPosition(prev => {
        let newX = prev.x + velocity.x;
        let newY = prev.y + velocity.y;
        let newVx = velocity.x;
        let newVy = velocity.y;

        // Boundary collision
        if (newX < -window.innerWidth / 2 || newX > window.innerWidth / 2) {
          newVx = -velocity.x * 0.9;
          newX = prev.x;
        }
        if (newY < -window.innerHeight / 2 || newY > window.innerHeight / 2) {
          newVy = -velocity.y * 0.9;
          newY = prev.y;
        }

        // Behavior patterns
        switch (skill.behavior) {
          case 'orbital':
            const angle = Date.now() * 0.001 * skill.speed;
            const radius = 200 + index * 50;
            newX = Math.cos(angle + index) * radius;
            newY = Math.sin(angle + index) * radius;
            break;
          case 'pulse':
            newVx += (Math.sin(Date.now() * 0.001) * 0.1);
            newVy += (Math.cos(Date.now() * 0.001) * 0.1);
            break;
          case 'float':
            newVy += Math.sin(Date.now() * 0.001 + index) * 0.05;
            break;
        }

        setVelocity({ x: newVx, y: newVy });
        return { x: newX, y: newY };
      });
    };

    const interval = setInterval(updatePosition, 16);
    return () => clearInterval(interval);
  }, [skill.behavior, skill.speed, index, velocity]);

  return (
    <motion.div
      ref={containerRef}
      className="absolute"
      style={{
        x: position.x,
        y: position.y,
      }}
      animate={{
        scale: isHovered ? 1.2 : 1,
        rotate: isHovered ? 180 : 0,
      }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="rounded-full backdrop-blur-sm border-2 flex items-center justify-center transition-all duration-300"
        style={{
          width: skill.size,
          height: skill.size,
          backgroundColor: `${skill.color}20`,
          borderColor: skill.color,
          boxShadow: `0 0 ${isHovered ? '40px' : '20px'} ${skill.color}${isHovered ? '80' : '40'}`,
        }}
      >
        <motion.span
          animate={{ opacity: isHovered ? 0 : 1 }}
          className="text-sm font-medium"
          style={{ color: skill.color }}
        >
          {skill.name.split(' ')[0]}
        </motion.span>
        
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute bg-black/80 backdrop-blur-md p-4 rounded-lg w-64"
              style={{ left: 'calc(100% + 20px)' }}
            >
              <h3 className="text-lg font-bold mb-2" style={{ color: skill.color }}>
                {skill.name}
              </h3>
              <p className="text-sm text-gray-300">{skill.description}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function SkillsWorld() {
  return (
    <div className="h-screen w-screen overflow-hidden relative bg-gradient-to-br from-black to-gray-900">
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 0.1, y: 0 }}
          className="text-8xl md:text-9xl font-bold tracking-tighter text-center"
        >
          SKILLS AS ENERGY
        </motion.h2>
      </div>
      
      <div className="absolute inset-0">
        {skillsData.map((skill, index) => (
          <SkillParticle
            key={skill.id}
            skill={skill}
            index={index}
          />
        ))}
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center text-gray-500"
      >
        <p>Hover the particles to reveal their essence</p>
        <p className="text-sm mt-2">Each moves according to its nature</p>
      </motion.div>
    </div>
  );
}