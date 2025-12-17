'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { useMousePosition } from '@/hooks/useMousePosition';
import gsap from 'gsap';

export default function IdentityWorld() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const { x, y } = useMousePosition();
  const [isRevealed, setIsRevealed] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 15 });

  useEffect(() => {
    mouseX.set(x);
    mouseY.set(y);
  }, [x, y, mouseX, mouseY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animationId;
    
    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = 100;
      
      // Draw morphing shape
      ctx.beginPath();
      ctx.strokeStyle = '#00ff88';
      ctx.lineWidth = 2;
      
      for (let i = 0; i < Math.PI * 2; i += 0.01) {
        const distortion = Math.sin(Date.now() * 0.001 + i * 5) * 20;
        const px = centerX + (radius + distortion) * Math.cos(i + springX.get() * 0.0001);
        const py = centerY + (radius + distortion) * Math.sin(i + springY.get() * 0.0001);
        
        if (i === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      
      ctx.closePath();
      ctx.stroke();
      
      // Particles
      for (let i = 0; i < 50; i++) {
        const angle = (i / 50) * Math.PI * 2 + Date.now() * 0.0005;
        const distance = 150 + Math.sin(Date.now() * 0.001 + i) * 50;
        const px = centerX + distance * Math.cos(angle);
        const py = centerY + distance * Math.sin(angle);
        
        ctx.beginPath();
        ctx.fillStyle = 'rgba(0, 255, 136, 0.3)';
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [springX, springY]);

  const handleReveal = () => {
    setIsRevealed(true);
    
    // GSAP glitch effect
    gsap.to(containerRef.current, {
      duration: 0.1,
      filter: 'blur(5px)',
      repeat: 3,
      yoyo: true,
      onComplete: () => {
        gsap.to(containerRef.current, {
          duration: 0.3,
          filter: 'blur(0px)',
        });
      },
    });
  };

  return (
    <div
      ref={containerRef}
      className="h-screen w-screen flex items-center justify-center cursor-pointer"
      onClick={handleReveal}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
      />
      
      <div className="relative z-20 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <div className="text-6xl font-bold tracking-tighter">
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="inline-block"
            >
              Δ
            </motion.span>
          </div>
        </motion.div>
        
        <AnimatePresence>
          {isRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
              >
                MOVE THROUGH CODE
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-xl text-gray-400 max-w-2xl"
              >
                I build digital experiences that breathe, react, and feel alive.
                Motion is my language, interaction is my conversation.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
        
        {!isRevealed && (
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-gray-500 mt-8"
          >
            Click to reveal identity
          </motion.p>
        )}
      </div>
    </div>
  );
}