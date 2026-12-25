import React from 'react';
import { ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaPhone } from 'react-icons/fa6';
import Logo from './Logo';

const footerSocials = [
  {
    Icon: FaGithub,
    href: 'https://github.com/jagadeeshveeranki36',
    label: 'GitHub Profile',
    external: true,
  },
  {
    Icon: FaLinkedinIn,
    href: 'https://www.linkedin.com/in/jagadeesh-veeranki-94a5b2300/',
    label: 'LinkedIn Profile',
    external: true,
  },
  {
    Icon: FaEnvelope,
    href: 'mailto:jagadeeshveeranki30@gmail.com',
    label: 'Email Address',
    external: false,
  },
  {
    Icon: FaPhone,
    href: 'tel:+916302471838',
    label: 'Phone Number',
    external: false,
  },
];

const quickLinks = ['About', 'Skills', 'Projects', 'Education', 'Certifications', 'Contact'];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id) => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (id === 'top') {
      if (window.__lenis && !reduceMotion) window.__lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis && !reduceMotion) window.__lenis.scrollTo(el, { offset: -64 });
    else el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-line bg-surface relative overflow-hidden">
      <div className="section-wrap py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-line">
          <div className="md:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <Logo className="w-8 h-8 flex-shrink-0" />
              <span className="font-display font-bold text-[15px] text-ink">
                Jagadeesh Veeranki
              </span>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-sm">
              Pursuing MCA | Passionate Java Full Stack Developer building robust enterprise applications and sleek web experiences.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-ink-muted">Sections</h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {quickLinks.map((name) => (
                <a
                  key={name}
                  href={`#${name.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(name.toLowerCase());
                  }}
                  className="text-ink-secondary hover:text-accent focus-ring rounded-tag w-fit transition-colors duration-150"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 md:text-right space-y-4">
            <div className="flex md:justify-end items-center gap-2">
              {footerSocials.map(({ Icon, href, label, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  title={label}
                  className="w-9 h-9 rounded-control border border-line-strong bg-paper text-ink-secondary hover:text-accent hover:border-accent/45 hover:-translate-y-0.5 shadow-3d inline-flex items-center justify-center focus-ring transition-[color,border-color,transform] duration-150"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollTo('top')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent cursor-pointer focus-ring rounded-tag transition-colors duration-150"
            >
              Back to top
              <ArrowUp className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-6 text-xs text-ink-muted">
          <p>© {currentYear} Jagadeesh Veeranki. All rights reserved.</p>
          <p>Built with React, Three.js, GSAP, Lenis &amp; Framer Motion.</p>
        </div>

        <div
          aria-hidden="true"
          style={{ perspective: '800px' }}
          className="pt-8 md:pt-12 select-none overflow-hidden"
        >
          <p
            style={{ transform: 'rotateX(28deg)' }}
            className="font-display font-bold text-[clamp(1.65rem,7.2vw,5.5rem)] leading-[0.95] tracking-[-0.04em] text-ink/[0.06] whitespace-nowrap text-center origin-bottom"
          >
            Jagadeesh Veeranki
          </p>
        </div>
      </div>
    </footer>
  );
}
