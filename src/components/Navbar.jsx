import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import Logo from './Logo';

const navLinks = [
  { name: 'Home', href: '#home', index: '01' },
  { name: 'About', href: '#about', index: '02' },
  { name: 'Skills', href: '#skills', index: '03' },
  { name: 'Projects', href: '#projects', index: '04' },
  { name: 'Education', href: '#education', index: '05' },
  { name: 'Certifications', href: '#certifications', index: '06' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const allIds = [...navLinks.map((l) => l.href.slice(1)), 'contact'];
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 14);

      let current = 'home';
      for (const id of allIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) {
          current = id;
        }
      }
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
      } else {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const handleClickLink = (href) => {
    setIsOpen(false);
    const el = document.getElementById(href.slice(1));
    if (!el) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.__lenis && !reduceMotion) {
      window.__lenis.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-16 ${
          isScrolled
            ? 'bg-paper/95 backdrop-blur-md border-b border-line'
            : 'bg-paper/75 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 md:px-10 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleClickLink('#home');
            }}
            className="inline-flex items-center gap-2 sm:gap-2.5 focus-ring rounded-control pr-1 min-w-0 flex-shrink"
          >
            <Logo className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
            <span className="font-display font-bold text-[14px] sm:text-[15px] tracking-[-0.02em] text-ink truncate whitespace-nowrap">
              Jagadeesh Veeranki
            </span>
          </a>

          {/* Center Architectural Nav */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1 flex-shrink-0">
            {navLinks.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClickLink(link.href);
                  }}
                  className={`relative px-2.5 xl:px-3 h-9 inline-flex items-center text-[13px] xl:text-[13.5px] font-medium whitespace-nowrap rounded-control focus-ring transition-colors duration-150 ${
                    isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-emerald-rule"
                      className="absolute left-2.5 right-2.5 xl:left-3 xl:right-3 bottom-1 h-[2px] rounded-full bg-accent"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleClickLink('#contact');
              }}
              className={`h-9 px-4 rounded-control text-[13px] font-semibold inline-flex items-center justify-center focus-ring transition-colors duration-150 ${
                activeSection === 'contact'
                  ? 'bg-accent-btn text-accent-fg shadow-btn'
                  : 'bg-surface border border-line-strong text-ink hover:border-accent/50 hover:text-accent'
              }`}
            >
              Contact
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="w-9 h-9 rounded-control border border-line-strong bg-surface hover:bg-raised text-ink inline-flex items-center justify-center cursor-pointer focus-ring transition-colors duration-150"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isOpen ? (
                <X className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Menu className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, rotateX: -8, y: -12 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, rotateX: -8, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top center', perspective: '1000px' }}
            className="fixed inset-0 top-16 bg-paper z-50 lg:hidden flex flex-col justify-between px-6 py-8 border-t border-line overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              <p className="text-xs font-medium text-ink-muted pb-2">
                Navigation
              </p>
              {[...navLinks, { name: 'Contact', href: '#contact', index: '07' }].map((link) => {
                const id = link.href.slice(1);
                const isActive = activeSection === id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClickLink(link.href);
                    }}
                    className={`px-4 py-3.5 rounded-control border flex items-center justify-between focus-ring transition-colors duration-150 ${
                      isActive
                        ? 'bg-accent-btn text-accent-fg border-accent-btn shadow-btn'
                        : 'bg-surface text-ink border-line hover:bg-raised'
                    }`}
                  >
                    <span className="font-display text-lg font-semibold">
                      {link.name}
                    </span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? 'opacity-80' : 'text-ink-muted'
                      }`}
                    >
                      {link.index}
                    </span>
                  </a>
                );
              })}
            </nav>

            <p className="text-xs text-ink-muted pt-8">
              © {new Date().getFullYear()} Jagadeesh Veeranki · MCA Developer
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
