import gsap from 'gsap';

// Custom GSAP plugins for enhanced animations
export class MorphSVGPlugin {
  static register() {
    if (typeof window === 'undefined') return;
    
    gsap.registerPlugin({
      name: 'morphSVG',
      init(target, value) {
        if (!target.getAttribute) return;
        
        const originalPath = target.getAttribute('d');
        this.originalPath = originalPath;
        
        this.add(target, 'd', originalPath, value, 0, 1);
      },
      render(progress, data) {
        if (!data.tween) return;
        
        const start = data.start;
        const end = data.end;
        
        // Simple path interpolation (for demo purposes)
        // In production, use a proper SVG morphing library
        if (progress < 0.5) {
          data.target.setAttribute('d', start);
        } else {
          data.target.setAttribute('d', end);
        }
      }
    });
  }
}

export class PhysicsPlugin {
  static register() {
    gsap.registerPlugin({
      name: 'physics2D',
      init(target, value) {
        const { velocity, friction, gravity } = value;
        
        this.vx = velocity?.x || 0;
        this.vy = velocity?.y || 0;
        this.friction = friction || 0.98;
        this.gravity = gravity || 0;
        
        this.add(target, 'physics', 0, 1, 0, 1);
      },
      render(progress, data) {
        const tween = data.tween;
        const target = data.target;
        
        // Apply physics
        this.vy += this.gravity;
        this.vx *= this.friction;
        this.vy *= this.friction;
        
        const x = target._gsap?.x || 0;
        const y = target._gsap?.y || 0;
        
        gsap.set(target, {
          x: x + this.vx,
          y: y + this.vy,
        });
        
        // Boundary check
        if (Math.abs(this.vx) < 0.01 && Math.abs(this.vy) < 0.01) {
          tween.kill();
        }
      }
    });
  }
}

export class GlitchPlugin {
  static register() {
    gsap.registerPlugin({
      name: 'glitch',
      init(target, value) {
        const { intensity = 1, duration = 0.1 } = value;
        this.intensity = intensity;
        this.duration = duration;
        this.originalStyle = {
          filter: target.style.filter,
          transform: target.style.transform,
        };
        
        this.add(target, 'glitch', 0, 1, 0, 1);
      },
      render(progress, data) {
        const target = data.target;
        const time = data.tween.time();
        
        // Apply glitch effect
        if (time % this.duration < this.duration / 2) {
          const glitchX = (Math.random() - 0.5) * 10 * this.intensity;
          const glitchY = (Math.random() - 0.5) * 10 * this.intensity;
          
          target.style.transform = `${this.originalStyle.transform} translate(${glitchX}px, ${glitchY}px)`;
          target.style.filter = `hue-rotate(${Math.random() * 360}deg) contrast(${1 + Math.random() * 0.5})`;
        } else {
          target.style.transform = this.originalStyle.transform;
          target.style.filter = this.originalStyle.filter;
        }
      }
    });
  }
}

export class ParticleSystemPlugin {
  static register() {
    gsap.registerPlugin({
      name: 'particleExplosion',
      defaults: {
        count: 50,
        colors: ['#00ff88', '#0088ff', '#ff0088', '#ffaa00'],
        size: { min: 2, max: 8 },
        speed: { min: 50, max: 200 },
        gravity: 0.5,
        friction: 0.98,
      },
      
      init(container, config) {
        this.config = { ...this.defaults, ...config };
        this.particles = [];
        this.container = container;
        
        // Create particles
        for (let i = 0; i < this.config.count; i++) {
          this.createParticle(i);
        }
        
        this.add(this, 'progress', 0, 1, 0, 1);
      },
      
      createParticle(index) {
        const particle = document.createElement('div');
        particle.className = 'absolute rounded-full pointer-events-none';
        
        const size = gsap.utils.random(
          this.config.size.min,
          this.config.size.max
        );
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = gsap.utils.random(this.config.colors);
        
        this.container.appendChild(particle);
        
        this.particles.push({
          element: particle,
          x: 0,
          y: 0,
          vx: gsap.utils.random(-this.config.speed.max, this.config.speed.max),
          vy: gsap.utils.random(-this.config.speed.max, this.config.speed.max),
          life: 1,
          decay: gsap.utils.random(0.01, 0.03),
        });
      },
      
      render(progress, data) {
        this.particles.forEach((particle, i) => {
          // Update physics
          particle.vy += this.config.gravity;
          particle.vx *= this.config.friction;
          particle.vy *= this.config.friction;
          
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.life -= particle.decay;
          
          // Update element
          if (particle.life > 0) {
            particle.element.style.transform = `translate(${particle.x}px, ${particle.y}px)`;
            particle.element.style.opacity = particle.life;
          } else {
            // Remove dead particle
            particle.element.remove();
            this.particles.splice(i, 1);
          }
        });
        
        // Kill tween when all particles are gone
        if (this.particles.length === 0) {
          data.tween.kill();
        }
      },
      
      kill() {
        this.particles.forEach(particle => particle.element.remove());
        this.particles = [];
      }
    });
  }
}

export class ScrollTrigger3D {
  static register() {
    gsap.registerPlugin({
      name: 'scroll3D',
      init(target, config) {
        const {
          perspective = 1000,
          rotateX = 0,
          rotateY = 0,
          depth = 100,
          ease = 'none'
        } = config;
        
        this.perspective = perspective;
        this.rotateX = rotateX;
        this.rotateY = rotateY;
        this.depth = depth;
        this.ease = ease;
        
        // Set initial 3D perspective
        gsap.set(target, {
          perspective: this.perspective,
          transformStyle: 'preserve-3d',
        });
        
        this.add(target, 'scroll3D', 0, 1, 0, 1);
      },
      
      render(progress, data) {
        const target = data.target;
        const scrollProgress = data.tween.progress();
        
        // Calculate 3D transformations based on scroll
        const rotateX = this.rotateX * scrollProgress;
        const rotateY = this.rotateY * scrollProgress;
        const translateZ = this.depth * (scrollProgress - 0.5) * 2;
        
        gsap.set(target, {
          rotationX: rotateX,
          rotationY: rotateY,
          z: translateZ,
          transformOrigin: 'center center',
        });
      }
    });
  }
}

// Custom easing functions
export const CustomEase = {
  elasticOut: (amplitude = 1, period = 0.3) => {
    return gsap.parseEase(`elastic.out(${amplitude}, ${period})`);
  },
  
  bounceOut: (bounces = 3, decay = 2) => {
    return (progress) => {
      for (let a = 0, b = 1; 1; a += b, b /= decay) {
        if (progress >= (7 - 4 * a) / 11) {
          return -Math.pow((11 - 6 * a - 11 * progress) / 4, 2) + Math.pow(b, 2);
        }
      }
    };
  },
  
  ripple: (waves = 3) => {
    return (progress) => {
      return Math.sin(progress * Math.PI * waves) * Math.sin(progress * Math.PI);
    };
  },
  
  smoothStep: () => {
    return (progress) => {
      return progress * progress * (3 - 2 * progress);
    };
  },
};

// Initialize all plugins
export const initializeGSAPPlugins = () => {
  if (typeof window === 'undefined') return;
  
  MorphSVGPlugin.register();
  PhysicsPlugin.register();
  GlitchPlugin.register();
  ParticleSystemPlugin.register();
  ScrollTrigger3D.register();
  
  // Register custom eases
  Object.entries(CustomEase).forEach(([name, ease]) => {
    gsap.registerEase(name, ease);
  });
  
  console.log('GSAP plugins initialized');
};