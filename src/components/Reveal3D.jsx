import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Reveal3D({
  children,
  className = '',
  delay = 0,
  direction = 'up', // 'up' | 'left' | 'right'
  duration = 0.72,
}) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const el = innerRef.current;
    const trigger = outerRef.current;
    if (!el || !trigger) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      gsap.set(el, { opacity: 1, x: 0, y: 0, rotateX: 0, rotateY: 0 });
      return;
    }

    const fromVars =
      direction === 'left'
        ? { opacity: 0, x: -32, y: 12, rotateY: 12 }
        : direction === 'right'
        ? { opacity: 0, x: 32, y: 12, rotateY: -12 }
        : { opacity: 0, y: 28, rotateX: 12 };

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        fromVars,
        {
          opacity: 1,
          x: 0,
          y: 0,
          rotateX: 0,
          rotateY: 0,
          duration,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, outerRef);

    return () => ctx.revert();
  }, [delay, direction, duration]);

  return (
    <div
      ref={outerRef}
      style={{ perspective: '1200px' }}
      className={`w-full ${className.includes('h-full') ? 'h-full' : ''}`}
    >
      <div
        ref={innerRef}
        style={{ transformOrigin: 'center bottom' }}
        className={`will-change-transform ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
