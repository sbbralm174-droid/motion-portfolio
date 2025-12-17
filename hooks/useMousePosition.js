import { useState, useEffect } from 'react';

export const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return mousePosition;
};

export const useScrollVelocity = () => {
  const [velocity, setVelocity] = useState(0);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [lastTimestamp, setLastTimestamp] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateVelocity = () => {
      const currentScrollY = window.scrollY;
      const currentTimestamp = Date.now();

      if (lastTimestamp) {
        const deltaY = Math.abs(currentScrollY - lastScrollY);
        const deltaTime = currentTimestamp - lastTimestamp;
        const currentVelocity = deltaTime ? deltaY / deltaTime : 0;

        setVelocity(currentVelocity);
      }

      setLastScrollY(currentScrollY);
      setLastTimestamp(currentTimestamp);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateVelocity);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY, lastTimestamp]);

  return velocity;
};

export const useWorldTransition = () => {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const transitionToWorld = async (fromIndex, toIndex) => {
    setIsTransitioning(true);

    // Create portal animation
    const portal = document.createElement('div');
    portal.className = 'fixed inset-0 z-50 bg-black';
    portal.style.clipPath = `circle(0% at 50% 50%)`;
    document.body.appendChild(portal);

    // Animate portal expansion
    await gsap.to(portal.style, {
      clipPath: 'circle(150% at 50% 50%)',
      duration: 0.8,
      ease: 'power2.inOut',
    });

    // Cleanup
    setTimeout(() => {
      portal.remove();
      setIsTransitioning(false);
    }, 100);

    return new Promise((resolve) => setTimeout(resolve, 900));
  };

  return { transitionToWorld, isTransitioning };
};