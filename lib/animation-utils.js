import gsap from 'gsap';

export const createStaggeredAnimation = (elements, config = {}) => {
  const defaults = {
    delay: 0.1,
    duration: 0.6,
    ease: 'power2.out',
    y: 20,
    opacity: 0,
    stagger: 0.1,
  };

  return gsap.from(elements, {
    ...defaults,
    ...config,
  });
};

export const createMorphAnimation = (element, paths = []) => {
  if (!element || paths.length < 2) return;

  let currentIndex = 0;

  const morph = () => {
    gsap.to(element, {
      duration: 2,
      attr: { d: paths[currentIndex] },
      ease: 'sine.inOut',
      onComplete: () => {
        currentIndex = (currentIndex + 1) % paths.length;
        morph();
      },
    });
  };

  morph();
};

export const createParticleSystem = (container, count = 100) => {
  const particles = [];

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'absolute rounded-full';
    particle.style.width = `${Math.random() * 4 + 2}px`;
    particle.style.height = particle.style.width;
    particle.style.backgroundColor = `rgba(0, 255, 136, ${Math.random() * 0.5 + 0.1})`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;

    container.appendChild(particle);
    particles.push(particle);

    // Animate particle
    gsap.to(particle, {
      x: () => (Math.random() - 0.5) * 100,
      y: () => (Math.random() - 0.5) * 100,
      duration: Math.random() * 3 + 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }

  return () => {
    particles.forEach(p => p.remove());
  };
};

export const createOrbitalAnimation = (element, radius = 100, speed = 1) => {
  let angle = 0;

  const updatePosition = () => {
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    gsap.to(element, {
      x,
      y,
      duration: 0.1,
      ease: 'none',
    });

    angle += 0.01 * speed;
    requestAnimationFrame(updatePosition);
  };

  updatePosition();
};

export const createGlitchEffect = (element) => {
  const originalText = element.textContent;
  const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~';

  const glitch = () => {
    let glitchedText = '';
    for (let i = 0; i < originalText.length; i++) {
      if (Math.random() > 0.9) {
        glitchedText += glitchChars[Math.floor(Math.random() * glitchChars.length)];
      } else {
        glitchedText += originalText[i];
      }
    }

    element.textContent = glitchedText;

    if (Math.random() > 0.7) {
      setTimeout(() => {
        element.textContent = originalText;
      }, 50);
    }

    setTimeout(glitch, Math.random() * 200 + 100);
  };

  glitch();
};