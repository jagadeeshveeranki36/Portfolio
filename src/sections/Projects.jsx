import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, Check, ArrowRight } from 'lucide-react';
import { FaGithub, FaServer, FaDesktop, FaLayerGroup } from 'react-icons/fa6';
import Reveal3D from '../components/Reveal3D';
import Tilt3DCard from '../components/Tilt3DCard';
import TechLogo from '../components/TechLogo';

const projects = [
  {
    id: 1,
    index: '01',
    title: 'Expense Tracker (Java Full-Stack Web App)',
    tagline: 'Enterprise personal finance management platform built with Spring Boot & React',
    summary:
      'Architected and built a comprehensive full-stack multi-user personal finance platform featuring stateless JWT authentication, multi-currency ledger tracking across 8 currencies, and automated budget analytics.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate / JPA', 'MySQL', 'React', 'REST APIs', 'Docker', 'Maven'],
    architecture:
      'Layered Enterprise Architecture with Spring Boot REST Controllers, Service Layer, Spring Data Repositories, and JWT stateless authentication.',
    features: [
      'Stateless authentication & role-based access control (RBAC) with Spring Security, BCrypt password hashing, and JWT tokens.',
      'Dynamic React analytics dashboard with animated stat counters, interactive charts (Chart.js), and real-time expense threshold triggers.',
      'Multi-format data export & reporting pipeline: structured Excel spreadsheets and branded PDF statements.',
      'Robust relational schema mapped via Hibernate ORM and Spring Data JPA with transactional consistency.',
      'Complete RESTful API specifications with request validation, global exception handlers, and structured HTTP error responses.',
      'Containerized with multi-stage Docker builds and automated Maven dependency management.',
    ],
    demoLink: 'https://jagadeeshveeranki36.github.io/Expense-Tracker/#/landing',
    githubLink: 'https://github.com/jagadeeshveeranki36/Expense-Tracker',
    Icon: FaServer,
  },
  {
    id: 2,
    index: '02',
    title: 'Task Manager (Full-Stack & Productivity Engine)',
    tagline: 'A robust task scheduler and workflow management application',
    summary:
      'Engineered a full-featured task and workflow manager combining a reliable background scheduling engine with instant user notifications, priority pipelines, and offline-first state synchronization.',
    tech: ['Java', 'Spring Boot', 'Spring Task Scheduler', 'Hibernate', 'SQLite / MySQL', 'React', 'Tailwind CSS'],
    architecture:
      'Decoupled full-stack architecture utilizing Spring @Scheduled background task daemons, transactional persistence, and a companion responsive web interface.',
    features: [
      'High-precision background scheduling engine utilizing Spring Task Scheduler with automated job monitoring.',
      'Interactive alert notifications with live countdowns, snooze options, and instant status updates.',
      'Color-coded priority matrix (Low/Medium/High), live status metrics (Total/Pending/Done/Overdue), and multi-criteria filtering.',
      'Optimized relational data models with clean entity relationships, cascade operations, and indexed queries.',
      'Responsive, modern UI built with React and Tailwind CSS featuring instant client-side state caching.',
      'Full offline-first reliability and isolated local data persistence.',
    ],
    demoLink: 'https://jagadeeshveeranki36.github.io/Task-Manager/',
    githubLink: 'https://github.com/jagadeeshveeranki36/Task-Manager',
    Icon: FaDesktop,
  },
  {
    id: 3,
    index: '03',
    title: 'Portfolio',
    tagline: 'An award-winning caliber interactive portfolio',
    summary:
      'Designed and developed this personal portfolio showcasing advanced motion design principles, a custom WebGL 3D canvas sphere, magnetic elements, and fluid layout storyboards.',
    tech: ['React 19', 'Vite', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Three.js'],
    architecture:
      'Modular React architecture with code-split vendor chunks, custom hooks, and dynamic browser fallbacks.',
    features: [
      'Interactive 3D WebGL wireframe sphere with custom orbit dust particles that tracks mouse coords.',
      'GSAP animations and Framer Motion micro-interactions.',
      'Cassie-style string pull theme toggle with spring bounce and localStorage persistence.',
      'Smooth scroll reveals and kinetic typography reveals.',
      'Automatic CI/CD deployment pipeline via GitHub Actions and auto-sync file watchers.',
    ],
    demoLink: 'https://jagadeeshveeranki36.github.io/Portfolio/',
    githubLink: 'https://github.com/jagadeeshveeranki36/Portfolio',
    Icon: FaLayerGroup,
  },
];

function parseTitle(fullTitle) {
  const openIdx = fullTitle.indexOf(' (');
  if (openIdx === -1) return { name: fullTitle, category: 'Web Application' };
  return {
    name: fullTitle.slice(0, openIdx),
    category: fullTitle.slice(openIdx + 2).replace(/\)$/, ''),
  };
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      lastTriggerRef.current?.focus();
    };
  }, [selectedProject]);

  const openModal = (project, e) => {
    lastTriggerRef.current = e.currentTarget;
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-28 border-t border-line relative">
      <div className="section-wrap">
        <div className="section-heading">
          <div>
            <span className="section-kicker">04 · Selected Work</span>
            <h2 className="section-title">Projects</h2>
          </div>
        </div>

        {/* Wide Alternating Featured Showcase Panels */}
        <div className="space-y-12 md:space-y-14">
          {projects.map((project, idx) => {
            const { name, category } = parseTitle(project.title);
            const Icon = project.Icon;
            const reversed = idx % 2 === 1;

            return (
              <Reveal3D key={project.id} direction={reversed ? 'right' : 'left'}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-7 space-y-5 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-medium text-accent bg-accent-soft border border-accent/25 px-2.5 py-1 rounded-tag tabular-nums">
                        {project.index}
                      </span>
                      <span className="text-xs font-medium text-ink-muted">
                        {category}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight tracking-[-0.025em]">
                      {name}
                    </h3>

                    <p className="text-[15px] font-medium text-accent leading-snug">
                      {project.tagline}
                    </p>

                    <p className="text-sm md:text-[15px] text-ink-secondary leading-relaxed max-w-[60ch]">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1.5 rounded-tag bg-surface border border-line text-ink-secondary"
                        >
                          <TechLogo name={t} className="w-3.5 h-3.5 flex-shrink-0" />
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={(e) => openModal(project, e)}
                        className="btn-primary h-10 px-5 text-sm"
                      >
                        Explore Case Study
                        <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                      </button>

                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary h-10 px-4 text-sm"
                      >
                        <FaGithub className="w-4 h-4" aria-hidden="true" />
                        GitHub
                      </a>

                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary h-10 px-4 text-sm"
                      >
                        <ExternalLink className="w-4 h-4" strokeWidth={1.6} />
                        Live demo
                      </a>
                    </div>
                  </div>

                  {/* Interactive 3D Architecture Preview Card */}
                  <div
                    className={`lg:col-span-5 ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <Tilt3DCard maxTilt={9} glareOpacity={0.16} scale={1.02}>
                      <div className="card-3d p-5 sm:p-6 md:p-7 space-y-5 preserve-3d">
                        {/* Window Title Chrome */}
                        <div
                          style={{ transform: 'translateZ(18px)' }}
                          className="flex items-center justify-between pb-4 border-b border-line"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="w-9 h-9 rounded-control bg-accent-soft border border-accent/25 text-accent inline-flex items-center justify-center">
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <div>
                              <p className="font-display text-sm font-bold text-ink leading-tight">
                                {name}
                              </p>
                              <p className="font-mono text-[11px] text-ink-muted">
                                Case study {project.index}
                              </p>
                            </div>
                          </div>
                          <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                        </div>

                        {/* Official Stack Logo Tile Grid */}
                        <div
                          style={{ transform: 'translateZ(26px)' }}
                          className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
                        >
                          {project.tech.slice(0, 6).map((t) => (
                            <div
                              key={t}
                              className="p-3 rounded-control bg-raised border border-line flex flex-col items-center justify-center gap-1.5 text-center"
                            >
                              <TechLogo name={t} className="w-5 h-5" />
                              <span className="text-[11px] font-medium text-ink-secondary leading-tight truncate w-full">
                                {t === 'Spring Task Scheduler' ? 'Scheduler' : t.split(' / ')[0]}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Architecture Note */}
                        <div
                          style={{ transform: 'translateZ(16px)' }}
                          className="p-3.5 rounded-control bg-paper border border-line text-xs text-ink-secondary leading-relaxed"
                        >
                          <span className="font-mono text-[10px] text-accent block mb-1">
                            Architecture
                          </span>
                          {project.architecture}
                        </div>
                      </div>
                    </Tilt3DCard>
                  </div>
                </div>
              </Reveal3D>
            );
          })}
        </div>
      </div>

      {/* Accessible 3D Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            style={{ perspective: '1200px' }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-ink/45 dark:bg-black/75 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: 20, rotateX: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, rotateX: -5, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-3xl max-h-[90svh] sm:max-h-[85vh] overflow-y-auto rounded-panel bg-surface border border-line-strong shadow-panel flex flex-col"
            >
              <div className="sticky top-0 z-10 px-5 sm:px-6 md:px-8 py-4 sm:py-5 bg-surface border-b border-line flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <span className="font-mono text-xs font-medium text-accent tabular-nums">
                    Case study {selectedProject.index}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="font-display text-xl sm:text-2xl font-bold text-ink leading-tight tracking-[-0.02em] break-words"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-ink-secondary">
                    {selectedProject.tagline}
                  </p>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="w-9 h-9 rounded-control border border-line-strong bg-raised hover:bg-accent-soft text-ink-secondary hover:text-accent inline-flex items-center justify-center flex-shrink-0 cursor-pointer focus-ring transition-colors duration-150"
                  aria-label="Close case study dialog"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>

              <div className="px-5 sm:px-6 md:px-8 py-5 sm:py-6 space-y-6">
                <div>
                  <h4 className="text-xs font-semibold text-ink-muted mb-2">
                    Overview
                  </h4>
                  <p className="text-sm md:text-[15px] text-ink-secondary leading-relaxed">
                    {selectedProject.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-ink-muted mb-3">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1.5 rounded-tag bg-raised border border-line text-ink"
                      >
                        <TechLogo name={t} className="w-3.5 h-3.5 flex-shrink-0" />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-ink-muted mb-2">
                    Architecture &amp; Patterns
                  </h4>
                  <div className="p-4 rounded-card bg-paper border border-line text-sm text-ink-secondary leading-relaxed">
                    {selectedProject.architecture}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-ink-muted mb-3">
                    Key Features
                  </h4>
                  <ul className="space-y-3">
                    {selectedProject.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-ink-secondary leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-positive flex-shrink-0 mt-0.5"
                          strokeWidth={2}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="sticky bottom-0 px-5 sm:px-6 md:px-8 py-4 bg-surface border-t border-line flex flex-col sm:flex-row gap-3">
                <a
                  href={selectedProject.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1"
                >
                  <FaGithub className="w-4 h-4" aria-hidden="true" />
                  GitHub Repo
                </a>
                <a
                  href={selectedProject.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1"
                >
                  <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
                  Live Demo
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
