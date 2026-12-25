import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 7,
  glare = true,
  glareOpacity = 0.14,
  scale = 1.015,
  perspective = 1100,
  preserve3D = true,
  as = 'div',
  ...props
}) {
  const ref = useRef(null);
  const [canTilt, setCanTilt] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const cardScale = useMotionValue(1);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareAlpha = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 22, mass: 0.6 };
  const smoothRotateX = useSpring(rotateX, springConfig);
  const smoothRotateY = useSpring(rotateY, springConfig);
  const smoothScale = useSpring(cardScale, springConfig);
  const smoothGlareX = useSpring(glareX, { stiffness: 200, damping: 25 });
  const smoothGlareY = useSpring(glareY, { stiffness: 200, damping: 25 });
  const smoothGlareAlpha = useSpring(glareAlpha, { stiffness: 220, damping: 26 });

  const glareBackground = useMotionTemplate`radial-gradient(circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(52, 211, 153, ${smoothGlareAlpha}), rgba(255, 255, 255, 0) 62%)`;

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanTilt(finePointer && !reduceMotion);
  }, []);

  const handleMouseMove = (e) => {
    if (!canTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * 2 * maxTilt);
    rotateY.set((px - 0.5) * 2 * maxTilt);
    cardScale.set(scale);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareAlpha.set(glareOpacity);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    cardScale.set(1);
    glareAlpha.set(0);
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <div style={{ perspective: `${perspective}px` }} className="h-full">
      <MotionTag
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: canTilt ? smoothRotateX : 0,
          rotateY: canTilt ? smoothRotateY : 0,
          scale: canTilt ? smoothScale : 1,
          transformStyle: preserve3D ? 'preserve-3d' : 'flat',
        }}
        className={`relative h-full will-change-transform ${className}`}
        {...props}
      >
        {children}

        {glare && canTilt && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
            style={{ background: glareBackground }}
          />
        )}
      </MotionTag>
    </div>
  );
}
