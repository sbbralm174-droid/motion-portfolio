'use client';

import { useState } from 'react';
import gsap from 'gsap';

export const useWorldTransition = () => {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const transitionToWorld = async (fromIndex, toIndex) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);

    // Create portal element
    const portal = document.createElement('div');
    portal.className = 'fixed inset-0 z-50 pointer-events-none';
    portal.style.background = 'radial-gradient(circle, rgba(0,0,0,0.8) 0%, rgba(0,0,0,1) 70%)';
    portal.style.clipPath = 'circle(0% at 50% 50%)';
    document.body.appendChild(portal);

    // Expand portal
    await gsap.to(portal.style, {
      clipPath: 'circle(150% at 50% 50%)',
      duration: 0.8,
      ease: 'power2.inOut',
    });

    // Wait a moment
    await new Promise(resolve => setTimeout(resolve, 100));

    // Contract portal
    gsap.to(portal.style, {
      clipPath: 'circle(0% at 50% 50%)',
      duration: 0.8,
      ease: 'power2.inOut',
      onComplete: () => {
        portal.remove();
        setIsTransitioning(false);
      },
    });

    return new Promise(resolve => setTimeout(resolve, 900));
  };

  return { transitionToWorld, isTransitioning };
};