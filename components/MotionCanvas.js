'use client';

import { useRef, useEffect, useState } from 'react';
import { useMousePosition } from '@/hooks/useMousePosition';
import gsap from 'gsap';

export default function MotionCanvas() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const { x, y } = useMousePosition();
  const [time, setTime] = useState(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let particles = [];
    let wavePoints = [];

    // Initialize canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
      initWavePoints();
    };

    // Create particles
    const initParticles = () => {
      particles = [];
      const particleCount = Math.floor((canvas.width * canvas.height) / 10000);
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          speedX: Math.random() * 2 - 1,
          speedY: Math.random() * 2 - 1,
          color: `hsla(${Math.random() * 60 + 180}, 100%, 60%, ${Math.random() * 0.3 + 0.1})`,
          waveOffset: Math.random() * Math.PI * 2,
        });
      }
    };

    // Create wave points for background waves
    const initWavePoints = () => {
      wavePoints = [];
      const waveCount = 4;
      const pointsPerWave = 50;
      
      for (let w = 0; w < waveCount; w++) {
        const wave = [];
        for (let i = 0; i <= pointsPerWave; i++) {
          wave.push({
            x: (i / pointsPerWave) * canvas.width,
            baseY: (canvas.height / (waveCount + 1)) * (w + 1),
            offset: Math.random() * Math.PI * 2,
            speed: 0.5 + Math.random() * 1.5,
          });
        }
        wavePoints.push(wave);
      }
    };

    // Update mouse position
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    // Drawing functions
    const drawBackgroundGradient = () => {
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) / 2
      );
      gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
      gradient.addColorStop(0.5, 'rgba(0, 20, 40, 0.1)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0.3)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    const drawWaves = (currentTime) => {
      wavePoints.forEach((wave, waveIndex) => {
        ctx.beginPath();
        ctx.moveTo(0, wave[0].baseY);
        
        wave.forEach((point, i) => {
          const waveHeight = 20 * (waveIndex + 1);
          const yOffset = Math.sin(currentTime * point.speed * 0.001 + point.offset + i * 0.1) * waveHeight;
          
          if (i === 0) {
            ctx.moveTo(point.x, point.baseY + yOffset);
          } else {
            ctx.lineTo(point.x, point.baseY + yOffset);
          }
        });
        
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, `rgba(0, ${100 + waveIndex * 50}, ${150 + waveIndex * 50}, 0.1)`);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fill();
      });
    };

    const drawParticles = (currentTime) => {
      particles.forEach(particle => {
        // Update particle position with wave motion
        const waveX = Math.sin(currentTime * 0.001 + particle.waveOffset) * 20;
        const waveY = Math.cos(currentTime * 0.001 + particle.waveOffset) * 20;
        
        particle.x += particle.speedX + waveX * 0.01;
        particle.y += particle.speedY + waveY * 0.01;
        
        // Mouse repulsion
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const repulsionRadius = 150;
        
        if (distance < repulsionRadius) {
          const force = (repulsionRadius - distance) / repulsionRadius;
          const angle = Math.atan2(dy, dx);
          particle.x -= Math.cos(angle) * force * 10;
          particle.y -= Math.sin(angle) * force * 10;
        }
        
        // Boundary check
        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
        particle.x = Math.max(0, Math.min(canvas.width, particle.x));
        particle.y = Math.max(0, Math.min(canvas.height, particle.y));
        
        // Draw particle with glow
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        
        // Glow effect
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 3
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(1, particle.color.replace('0.4', '0'));
        
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Draw connections
        particles.forEach(otherParticle => {
          const dx = otherParticle.x - particle.x;
          const dy = otherParticle.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = particle.color.replace('0.4', (0.1 * (1 - distance / 100)).toString());
            ctx.lineWidth = 0.3;
            ctx.stroke();
          }
        });
      });
    };

    const drawMouseInfluence = () => {
      // Draw mouse influence area
      const gradient = ctx.createRadialGradient(
        mouseX, mouseY, 0,
        mouseX, mouseY, 100
      );
      gradient.addColorStop(0, 'rgba(0, 255, 136, 0.1)');
      gradient.addColorStop(1, 'rgba(0, 255, 136, 0)');
      
      ctx.beginPath();
      ctx.arc(mouseX, mouseY, 100, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
      
      // Draw mouse pulse
      const pulseSize = 30 + Math.sin(Date.now() * 0.005) * 10;
      ctx.beginPath();
      ctx.arc(mouseX, mouseY, pulseSize, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 255, 136, 0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    const drawEnergyField = (currentTime) => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = 200 + Math.sin(currentTime * 0.001) * 50;
      
      ctx.beginPath();
      for (let i = 0; i < Math.PI * 2; i += 0.01) {
        const distortion = Math.sin(currentTime * 0.002 + i * 8) * 20;
        const px = centerX + (radius + distortion) * Math.cos(i);
        const py = centerY + (radius + distortion) * Math.sin(i);
        
        if (i === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.closePath();
      
      const gradient = ctx.createRadialGradient(
        centerX, centerY, radius - 50,
        centerX, centerY, radius + 50
      );
      gradient.addColorStop(0, 'rgba(0, 255, 136, 0.1)');
      gradient.addColorStop(0.5, 'rgba(0, 255, 136, 0.05)');
      gradient.addColorStop(1, 'rgba(0, 255, 136, 0)');
      
      ctx.fillStyle = gradient;
      ctx.fill();
    };

    // Main animation loop
    const animate = (currentTime) => {
      if (!isInView) return;
      
      // Clear with fade effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      setTime(currentTime);
      
      // Draw all elements
      drawBackgroundGradient();
      drawWaves(currentTime);
      drawEnergyField(currentTime);
      drawParticles(currentTime);
      drawMouseInfluence();
      
      animationId = requestAnimationFrame(animate);
    };

    // Intersection Observer for performance
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          setIsInView(entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );

    // Setup
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    observer.observe(canvas);

    // Start animation
    animationId = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, [isInView]);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{
          opacity: isInView ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      />
      
      {/* Performance warning for mobile */}
      <div className="absolute bottom-4 left-4 text-xs text-gray-500">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>LIVE CANVAS ACTIVE</span>
        </div>
      </div>
    </div>
  );
}