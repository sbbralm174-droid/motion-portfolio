import { motion } from 'framer-motion';

// Reusable animation presets for Framer Motion
export const motionPresets = {
  // Page transitions
  pageTransition: {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }
    },
    exit: { 
      opacity: 0, 
      y: -20,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
      }
    }
  },

  // World transitions
  worldEnter: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.34, 1.56, 0.64, 1]
      }
    },
    exit: {
      opacity: 0,
      scale: 1.05,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  },

  // Staggered children animations
  staggerContainer: {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      }
    }
  },

  staggerItem: {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.4,
        ease: "backIn"
      }
    }
  },

  // Floating animation
  float: {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  },

  // Pulse animation
  pulse: {
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  },

  // Glitch effect
  glitch: {
    animate: {
      x: [0, -2, 2, -2, 2, 0],
      y: [0, 2, -2, 2, -2, 0],
      transition: {
        duration: 0.3,
        repeat: 3,
        ease: "linear"
      }
    }
  },

  // Shimmer effect
  shimmer: {
    animate: {
      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "linear"
      }
    }
  },

  // Rotate continuously
  rotate: {
    animate: {
      rotate: 360,
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: "linear"
      }
    }
  },

  // Bounce in
  bounceIn: {
    initial: { scale: 0, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
        mass: 1
      }
    }
  },

  // Slide in from directions
  slideInLeft: {
    initial: { x: -100, opacity: 0 },
    animate: { 
      x: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  },

  slideInRight: {
    initial: { x: 100, opacity: 0 },
    animate: { 
      x: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  },

  slideInTop: {
    initial: { y: -100, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  },

  slideInBottom: {
    initial: { y: 100, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  },

  // Fade in with delay
  fadeIn: (delay = 0) => ({
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: {
        duration: 0.8,
        delay,
        ease: "easeOut"
      }
    }
  }),

  // Scale in with delay
  scaleIn: (delay = 0) => ({
    initial: { scale: 0, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1,
      transition: {
        duration: 0.6,
        delay,
        ease: "backOut"
      }
    }
  }),

  // Morph animation for shapes
  morph: {
    animate: {
      scale: [1, 1.2, 1],
      rotate: [0, 180, 360],
      borderRadius: ["20%", "50%", "20%"],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  },

  // Wave animation
  wave: {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
        times: [0, 0.5, 1]
      }
    }
  },

  // Particle burst
  particleBurst: {
    initial: { scale: 0, opacity: 0 },
    animate: (i) => ({ 
      scale: [0, 1, 0],
      opacity: [0, 1, 0],
      x: Math.cos(i * 0.5) * 100,
      y: Math.sin(i * 0.5) * 100,
      transition: {
        duration: 1,
        delay: i * 0.05,
        ease: "easeOut"
      }
    })
  },

  // Typewriter effect
  typewriter: {
    initial: { width: 0 },
    animate: { 
      width: "100%",
      transition: {
        duration: 2,
        ease: "linear"
      }
    }
  },

  // Blur in
  blurIn: {
    initial: { filter: "blur(10px)", opacity: 0 },
    animate: { 
      filter: "blur(0px)", 
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  },

  // Color shift
  colorShift: {
    animate: {
      backgroundColor: [
        "rgba(0, 255, 136, 0.1)",
        "rgba(0, 136, 255, 0.1)",
        "rgba(255, 0, 136, 0.1)",
        "rgba(0, 255, 136, 0.1)"
      ],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "linear"
      }
    }
  },

  // Parallax scroll
  parallax: (distance = 50) => ({
    initial: { y: distance, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  }),

  // Quick pop
  pop: {
    initial: { scale: 0 },
    animate: { 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 15
      }
    },
    exit: {
      scale: 0,
      transition: {
        duration: 0.2
      }
    }
  },

  // Hover effects
  hoverScale: {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 }
  },

  hoverLift: {
    whileHover: { 
      y: -5,
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)"
    },
    whileTap: { 
      y: 0,
      boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)"
    }
  },

  hoverGlow: (color = "#00ff88") => ({
    whileHover: {
      boxShadow: `0 0 20px ${color}`,
      borderColor: color
    }
  }),

  // Loading animations
  loadingSpin: {
    animate: {
      rotate: 360,
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: "linear"
      }
    }
  },

  loadingPulse: {
    animate: {
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  },

  // Attention grabbers
  attentionShake: {
    animate: {
      x: [0, -10, 10, -10, 10, 0],
      transition: {
        duration: 0.5,
        repeat: 2,
        ease: "easeInOut"
      }
    }
  },

  attentionFlash: {
    animate: {
      opacity: [1, 0.3, 1],
      transition: {
        duration: 0.3,
        repeat: 3,
        ease: "easeInOut"
      }
    }
  },

  // Complex animations
  orbit: (radius = 50, duration = 10) => ({
    animate: {
      x: [
        radius * Math.cos(0),
        radius * Math.cos(Math.PI / 2),
        radius * Math.cos(Math.PI),
        radius * Math.cos(3 * Math.PI / 2),
        radius * Math.cos(2 * Math.PI)
      ],
      y: [
        radius * Math.sin(0),
        radius * Math.sin(Math.PI / 2),
        radius * Math.sin(Math.PI),
        radius * Math.sin(3 * Math.PI / 2),
        radius * Math.sin(2 * Math.PI)
      ],
      transition: {
        duration,
        repeat: Infinity,
        ease: "linear"
      }
    }
  }),

  // Utility functions
  createStagger: (staggerChildren = 0.1, delayChildren = 0) => ({
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren
      }
    }
  }),

  createSequence: (sequence, options = {}) => {
    const { delay = 0, stagger = 0.1 } = options;
    return {
      initial: { opacity: 0 },
      animate: {
        opacity: 1,
        transition: {
          staggerChildren: stagger,
          delayChildren: delay
        }
      }
    };
  }
};

// Animation variants for specific components
export const componentVariants = {
  // Button variants
  button: {
    initial: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: { duration: 0.2 }
    },
    tap: { 
      scale: 0.95,
      transition: { duration: 0.1 }
    }
  },

  // Card variants
  card: {
    initial: { 
      opacity: 0, 
      y: 20,
      scale: 0.95 
    },
    animate: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    },
    hover: {
      y: -10,
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  },

  // Modal variants
  modal: {
    initial: { 
      opacity: 0,
      scale: 0.9,
      y: 20
    },
    animate: { 
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 20,
      transition: {
        duration: 0.3,
        ease: "easeIn"
      }
    }
  },

  // Tooltip variants
  tooltip: {
    initial: { 
      opacity: 0,
      scale: 0.8,
      y: 10
    },
    animate: { 
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 10,
      transition: {
        duration: 0.1,
        ease: "easeIn"
      }
    }
  },

  // Notification variants
  notification: {
    initial: { 
      x: 100,
      opacity: 0
    },
    animate: { 
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20
      }
    },
    exit: {
      x: 100,
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: "easeIn"
      }
    }
  }
};

// Special effect animations
export const specialEffects = {
  // Liquid fill effect
  liquidFill: {
    animate: {
      backgroundSize: ['200% 200%', '100% 100%'],
      backgroundPosition: ['0% 50%', '100% 50%'],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "linear"
      }
    }
  },

  // Noise texture animation
  noise: {
    animate: {
      backgroundPosition: ['0 0', '100% 100%'],
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: "linear"
      }
    }
  },

  // Scan line effect
  scanLine: {
    animate: {
      backgroundPosition: ['0% 0%', '0% 100%'],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "linear"
      }
    }
  },

  // CRT monitor effect
  crt: {
    animate: {
      opacity: [0.95, 1, 0.95],
      filter: ['brightness(1)', 'brightness(1.2)', 'brightness(1)'],
      transition: {
        duration: 0.1,
        repeat: Infinity,
        ease: "linear"
      }
    }
  },

  // Distortion effect
  distortion: {
    animate: {
      filter: [
        'hue-rotate(0deg) blur(0px)',
        'hue-rotate(180deg) blur(1px)',
        'hue-rotate(0deg) blur(0px)'
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }
};

// Helper function to combine animations
export const combineAnimations = (...animations) => {
  return animations.reduce((combined, anim) => {
    return {
      ...combined,
      ...anim,
      transition: {
        ...combined.transition,
        ...anim.transition
      }
    };
  }, {});
};

// Export all presets
export default {
  motionPresets,
  componentVariants,
  specialEffects,
  combineAnimations
};