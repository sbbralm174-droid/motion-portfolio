'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

const portals = [
  {
    id: 'nebula',
    title: 'NEBULA',
    type: 'Interactive WebGL Experience',
    color: '#8a2be2',
    description: 'A real-time generative art installation',
    particles: 50000,
    year: '2024',
  },
  {
    id: 'chronos',
    title: 'CHRONOS',
    type: 'Time-Based UI System',
    color: '#00bfff',
    description: 'Dynamic interfaces that evolve with time',
    interactions: '1M+',
    year: '2024',
  },
  {
    id: 'echo',
    title: 'ECHO',
    type: 'AI Motion System',
    color: '#ff1493',
    description: 'Animations that learn from user behavior',
    intelligence: 'Adaptive',
    year: '2023',
  },
  {
    id: 'quantum',
    title: 'QUANTUM',
    type: 'Physics Engine UI',
    color: '#00ff7f',
    description: 'Interfaces with real physical properties',
    fps: '120',
    year: '2023',
  },
];

function Portal({ portal, onClick, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative cursor-pointer"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: index * 0.2, type: 'spring' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(portal.id)}
    >
      <motion.div
        className="w-64 h-64 rounded-full relative overflow-hidden border-4"
        animate={{
          scale: isHovered ? 1.1 : 1,
          borderColor: isHovered ? `${portal.color}` : `${portal.color}40`,
          boxShadow: isHovered
            ? `0 0 60px ${portal.color}, inset 0 0 40px ${portal.color}`
            : `0 0 30px ${portal.color}40, inset 0 0 20px ${portal.color}20`,
        }}
        transition={{ duration: 0.3 }}
        style={{
          background: `radial-gradient(circle at 30% 30%, ${portal.color}20, transparent 70%)`,
        }}
      >
        {/* Animated portal effect */}
        <motion.div
          className="absolute inset-0"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            background: `conic-gradient(from 0deg, transparent, ${portal.color}40, transparent)`,
          }}
        />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.h3
            animate={{
              scale: isHovered ? 1.2 : 1,
              textShadow: isHovered
                ? `0 0 20px ${portal.color}`
                : 'none',
            }}
            className="text-3xl font-bold"
            style={{ color: portal.color }}
          >
            {portal.title}
          </motion.h3>
        </div>
        
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-4 left-0 right-0 text-center"
            >
              <p className="text-sm">{portal.type}</p>
              <p className="text-xs text-gray-400 mt-1">Click to enter</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function ProjectMicroExperience({ projectId, onClose }) {
  const project = portals.find(p => p.id === projectId);

  const handleClose = () => {
    gsap.to('#project-micro', {
      opacity: 0,
      scale: 0.8,
      duration: 0.5,
      onComplete: onClose,
    });
  };

  return (
    <motion.div
      id="project-micro"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-8"
      style={{
        background: `radial-gradient(circle at center, ${project.color}10 0%, black 70%)`,
      }}
    >
      <div className="relative max-w-4xl w-full">
        <motion.button
          onClick={handleClose}
          className="absolute -top-4 -right-4 text-2xl z-10 bg-black/50 rounded-full w-12 h-12 flex items-center justify-center hover:bg-black/80 transition-colors"
          whileHover={{ rotate: 90 }}
        >
          ×
        </motion.button>
        
        <motion.div
          className="bg-black/80 backdrop-blur-xl border rounded-2xl p-8 relative overflow-hidden"
          style={{ borderColor: `${project.color}40` }}
        >
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  background: project.color,
                  width: Math.random() * 100 + 20,
                  height: Math.random() * 100 + 20,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  x: [0, (Math.random() - 0.5) * 100],
                  y: [0, (Math.random() - 0.5) * 100],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
              />
            ))}
          </div>
          
          <div className="relative z-10">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-5xl font-bold mb-4"
              style={{ color: project.color }}
            >
              {project.title}
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-300 mb-6"
            >
              {project.description}
            </motion.p>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              {Object.entries(project).map(([key, value]) => {
                if (['id', 'title', 'description', 'color'].includes(key)) return null;
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-black/50 rounded-lg p-4 border"
                    style={{ borderColor: `${project.color}20` }}
                  >
                    <div className="text-sm text-gray-400 uppercase tracking-wider">
                      {key}
                    </div>
                    <div className="text-xl font-bold mt-1" style={{ color: project.color }}>
                      {value}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function ProjectsWorld() {
  const [activeProject, setActiveProject] = useState(null);

  const handlePortalClick = (portalId) => {
    setActiveProject(portalId);
  };

  const handleCloseProject = () => {
    setActiveProject(null);
  };

  return (
    <>
      <div className="h-screen w-screen bg-gradient-to-b from-black to-gray-900 flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center pt-16 mb-12"
        >
          <h1 className="text-6xl font-bold tracking-tighter mb-4">
            PORTALS TO WORLDS
          </h1>
          <p className="text-gray-500 text-lg">
            Each project is a unique universe of interaction
          </p>
        </motion.div>
        
        <div className="flex-1 flex items-center justify-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {portals.map((portal, index) => (
              <Portal
                key={portal.id}
                portal={portal}
                onClick={handlePortalClick}
                index={index}
              />
            ))}
          </div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-center pb-8 text-gray-500"
        >
          <p>Enter a portal to experience its micro-universe</p>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <ProjectMicroExperience
            projectId={activeProject}
            onClose={handleCloseProject}
          />
        )}
      </AnimatePresence>
    </>
  );
}