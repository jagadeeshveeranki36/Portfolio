import React from 'react';
import {
  SiSpringboot,
  SiSpringsecurity,
  SiHibernate,
  SiMysql,
  SiPostgresql,
  SiSqlite,
  SiReact,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiApachemaven,
  SiVite,
  SiFramer,
  SiThreedotjs,
  SiGreensock,
} from 'react-icons/si';
import { FaJava, FaServer, FaClock, FaCode } from 'react-icons/fa6';

const iconRegistry = {
  java: { Icon: FaJava, color: '#EA580C' },
  javascript: { Icon: SiJavascript, color: '#D97706' },
  sql: { Icon: SiPostgresql, color: '#336791' },
  html5: { Icon: SiHtml5, color: '#E34F26' },
  css3: { Icon: SiCss, color: '#2563EB' },
  python: { Icon: SiPython, color: '#3776AB' },
  'spring boot': { Icon: SiSpringboot, color: '#6DB33F' },
  'spring data jpa': { Icon: SiHibernate, color: '#8F8267' },
  'spring security': { Icon: SiSpringsecurity, color: '#6DB33F' },
  'spring security (jwt)': { Icon: SiSpringsecurity, color: '#6DB33F' },
  'spring task scheduler': { Icon: FaClock, color: '#6DB33F' },
  hibernate: { Icon: SiHibernate, color: '#8F8267' },
  'hibernate orm': { Icon: SiHibernate, color: '#8F8267' },
  'hibernate / jpa': { Icon: SiHibernate, color: '#8F8267' },
  'restful api design': { Icon: FaServer, color: '#10B981' },
  'rest apis': { Icon: FaServer, color: '#10B981' },
  mysql: { Icon: SiMysql, color: '#00758F' },
  'mysql / postgresql': { Icon: SiPostgresql, color: '#336791' },
  'sqlite / mysql': { Icon: SiSqlite, color: '#0F80CC' },
  react: { Icon: SiReact, color: '#06B6D4' },
  'react.js': { Icon: SiReact, color: '#06B6D4' },
  'react 19': { Icon: SiReact, color: '#06B6D4' },
  'tailwind css': { Icon: SiTailwindcss, color: '#0EA5E9' },
  maven: { Icon: SiApachemaven, color: '#C71A36' },
  docker: { Icon: SiDocker, color: '#2496ED' },
  'git & github': { Icon: SiGit, color: '#F05032' },
  github: { Icon: SiGithub, color: 'currentColor' },
  postman: { Icon: SiPostman, color: '#FF6C37' },
  vite: { Icon: SiVite, color: '#8B5CF6' },
  'framer motion': { Icon: SiFramer, color: '#EC4899' },
  gsap: { Icon: SiGreensock, color: '#16A34A' },
  'three.js': { Icon: SiThreedotjs, color: 'currentColor' },
};

export default function TechLogo({ name, className = 'w-4 h-4', colored = true }) {
  const key = name.trim().toLowerCase();
  const entry = iconRegistry[key];
  const Icon = entry?.Icon || FaCode;
  const style = colored && entry?.color && entry.color !== 'currentColor'
    ? { color: entry.color }
    : undefined;

  return <Icon className={className} style={style} aria-hidden="true" />;
}
