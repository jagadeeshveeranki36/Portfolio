import React from 'react';
import { motion } from 'framer-motion';
import Tilt3DCard from './Tilt3DCard';

export default function Portrait3D() {
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.94, rotateY: -12 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: '1200px' }}
      className="relative w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[320px] xl:max-w-[350px] mx-auto lg:ml-auto lg:mr-2 py-2 sm:py-4"
    >
      <Tilt3DCard maxTilt={11} glare={false} scale={1.02} perspective={1100}>
        <div className="relative aspect-square w-full flex items-center justify-center preserve-3d">
          {/* Outer rotating machined coordinate ring */}
          <svg
            viewBox="0 0 360 360"
            className="absolute inset-0 w-full h-full portrait-orbit pointer-events-none"
            aria-hidden="true"
            style={{ transform: 'translateZ(-10px)' }}
          >
            <circle
              cx="180"
              cy="180"
              r="172"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1"
              strokeDasharray="3 10"
            />
            <circle
              cx="180"
              cy="180"
              r="158"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.25"
              strokeDasharray="90 360"
              strokeLinecap="round"
            />
            <circle cx="180" cy="8" r="3.5" fill="var(--accent)" />
            <circle cx="180" cy="352" r="2.5" fill="var(--text-muted)" />
          </svg>

          {/* Elevated circular aperture housing profile.jpg */}
          <div
            style={{ transform: 'translateZ(20px)' }}
            className="relative w-[78%] aspect-square rounded-full p-2 bg-surface border border-line-strong shadow-panel"
          >
            <div className="w-full h-full rounded-full overflow-hidden bg-white border border-line">
              <img
                src={`${import.meta.env.BASE_URL}profile.jpg`}
                alt="Jagadeesh Veeranki, Java Full Stack Developer"
                className="w-full h-full object-cover object-top block"
                loading="eager"
                draggable="false"
              />
            </div>
          </div>

          {/* Floating 3D Credential Chip — Top Right */}
          <div
            style={{ transform: 'translateZ(42px)' }}
            className="hidden sm:flex items-center gap-2 absolute top-5 right-0 xl:-right-3 px-3 py-1.5 rounded-full bg-surface border border-line-strong shadow-3d-hover text-xs font-medium text-ink"
          >
            <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
            <span className="font-mono tabular-nums whitespace-nowrap">VRIT · MCA</span>
          </div>

          {/* Floating 3D Score Chip — Bottom Left */}
          <div
            style={{ transform: 'translateZ(46px)' }}
            className="hidden sm:flex items-center gap-2.5 absolute bottom-5 left-0 xl:-left-3 px-3.5 py-2 rounded-control bg-surface border border-line-strong shadow-3d-hover"
          >
            <span className="font-display text-lg font-bold leading-none text-accent tabular-nums">
              9.2
            </span>
            <span className="text-[11px] leading-tight text-ink-secondary whitespace-nowrap">
              B.Sc. CGPA
              <br />
              Honours
            </span>
          </div>
        </div>
      </Tilt3DCard>

      {/* Mobile-only compact info row below portrait (preserves chips without clipping on narrow screens) */}
      <div className="flex sm:hidden items-center justify-center gap-2.5 mt-4 flex-wrap">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-line-strong text-xs font-mono text-ink tabular-nums">
          <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
          VRIT · MCA
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-line-strong text-xs text-ink-secondary tabular-nums">
          <strong className="font-display font-bold text-accent">9.2</strong>
          B.Sc. CGPA Honours
        </span>
      </div>
    </motion.figure>
  );
}
