import React from 'react';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaPhone } from 'react-icons/fa6';

const socials = [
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

export default function SocialSidebar() {
  return (
    <aside
      aria-label="Social links"
      className="fixed left-3 2xl:left-6 bottom-0 z-30 hidden min-[1340px]:flex flex-col items-center gap-2 after:content-[''] after:w-px after:h-20 after:bg-line-strong after:mt-3"
    >
      {socials.map(({ Icon, href, label, external }) => (
        <a
          key={label}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={label}
          title={label}
          className="w-9 h-9 rounded-control border border-line-strong bg-surface text-ink-secondary hover:text-accent hover:border-accent/45 hover:-translate-y-0.5 shadow-3d inline-flex items-center justify-center focus-ring transition-[color,border-color,transform] duration-150"
        >
          <Icon className="w-4 h-4" aria-hidden="true" />
        </a>
      ))}
    </aside>
  );
}
