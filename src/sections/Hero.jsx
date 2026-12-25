import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { FaEnvelope, FaPhone } from 'react-icons/fa6';
import Portrait3D from '../components/Portrait3D';
import ThreeScene3D from '../components/ThreeScene3D';

const taglines = [
  'Java Full Stack Developer',
  'Spring Boot & React Developer',
  'MCA Student',
];

export default function Hero({ theme = 'dark' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % taglines.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.__lenis && !reduceMotion) {
      window.__lenis.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-24 lg:pb-14 flex items-center overflow-x-clip overflow-y-hidden"
    >
      {/* Live Interactive Three.js WebGL 3D Sculpture */}
      <ThreeScene3D theme={theme} />

      <div className="section-wrap w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          {/* Left Column: Headline, Role, Bio & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left min-w-0"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-line-strong shadow-3d mb-5 max-w-full">
              <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] sm:text-xs text-ink-secondary tabular-nums">
                01 · Portfolio — Eluru, India
              </span>
            </div>

            <h1 className="font-display font-bold text-[34px] sm:text-5xl lg:text-[54px] xl:text-[66px] leading-[1.04] tracking-[-0.035em] text-ink mb-3 sm:mb-4 break-words">
              Jagadeesh Veeranki
            </h1>

            {/* 3D Flipping Role Title */}
            <div className="min-h-[2rem] sm:min-h-[2.25rem] flex items-center mb-4 sm:mb-6" aria-live="off" style={{ perspective: '600px' }}>
              <AnimatePresence mode="wait">
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 8, rotateX: -30 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -8, rotateX: 30 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="text-base sm:text-lg md:text-xl font-medium text-accent"
                >
                  {taglines[index]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="text-[15px] sm:text-base md:text-[17px] text-ink-secondary max-w-[54ch] leading-relaxed mb-6 sm:mb-8">
              Currently pursuing an MCA at VRIT (JNTUK). I focus on clean enterprise architecture with Java &amp; Spring Boot, robust database design with Hibernate/JPA, and responsive, interactive frontends with React.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-7 sm:mb-9">
              <button
                type="button"
                onClick={() => handleScrollTo('projects')}
                className="btn-primary w-full sm:w-auto"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </button>

              <a
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                download="Jagadeesh_Veeranki_Resume.pdf"
                className="btn-secondary w-full sm:w-auto"
              >
                <Download className="w-4 h-4" strokeWidth={1.75} />
                Get Resume
              </a>
            </div>

            {/* Direct Contact Strip */}
            <div className="pt-5 sm:pt-6 border-t border-line w-full max-w-xl flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-5 text-[13px] sm:text-sm text-ink-secondary">
              <a
                href="mailto:jagadeeshveeranki30@gmail.com"
                className="inline-flex items-center gap-2 hover:text-accent focus-ring rounded-tag transition-colors duration-150 break-all sm:break-normal"
              >
                <FaEnvelope className="w-3.5 h-3.5 text-accent flex-shrink-0" aria-hidden="true" />
                jagadeeshveeranki30@gmail.com
              </a>
              <span className="hidden sm:inline text-line-strong" aria-hidden="true">|</span>
              <a
                href="tel:+916302471838"
                className="inline-flex items-center gap-2 hover:text-accent focus-ring rounded-tag tabular-nums transition-colors duration-150"
              >
                <FaPhone className="w-3.5 h-3.5 text-accent flex-shrink-0" aria-hidden="true" />
                +91 6302471838
              </a>
            </div>
          </motion.div>

          {/* Right Column: Circular Machined 3D Portrait Stage */}
          <div className="lg:col-span-5 w-full">
            <Portrait3D />
          </div>
        </div>
      </div>
    </section>
  );
}
