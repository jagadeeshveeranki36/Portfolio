import React from 'react';
import { Award, CheckCircle2, GraduationCap, ShieldCheck } from 'lucide-react';
import Reveal3D from '../components/Reveal3D';
import Tilt3DCard from '../components/Tilt3DCard';
import TechLogo from '../components/TechLogo';

const skillGroups = [
  {
    index: '01',
    title: 'Core Languages',
    subtitle: 'Foundation Stack',
    items: ['Java', 'JavaScript', 'SQL', 'HTML5', 'CSS3', 'Python'],
  },
  {
    index: '02',
    title: 'Backend Stack',
    subtitle: 'Spring Boot & Databases',
    items: [
      'Spring Boot',
      'Spring Data JPA',
      'Spring Security (JWT)',
      'Hibernate ORM',
      'RESTful API Design',
      'MySQL / PostgreSQL',
    ],
  },
  {
    index: '03',
    title: 'Frontend & DevOps Tools',
    subtitle: 'React, Build & Cloud',
    items: ['React.js', 'Tailwind CSS', 'Maven', 'Docker', 'Git & GitHub', 'Postman'],
  },
];

const softSkills = [
  'Adaptability & Flexibility',
  'Attention to Detail',
  'Decision-Making',
  'Effective Communication',
  'Creativity & Innovation',
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20 md:py-28 border-t border-line relative">
      <div className="section-wrap">
        <div className="section-heading">
          <div>
            <span className="section-kicker">03 · Capabilities</span>
            <h2 className="section-title">Skills</h2>
          </div>
        </div>

        {/* Top Horizontal 3-KPI Highlight Bar */}
        <Reveal3D>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            <Tilt3DCard maxTilt={6} glareOpacity={0.14} scale={1.015}>
              <div className="card-3d p-6 flex items-center gap-4 h-full preserve-3d">
                <span className="w-11 h-11 rounded-control bg-accent-soft border border-accent/25 text-accent inline-flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5" strokeWidth={1.6} />
                </span>
                <div style={{ transform: 'translateZ(18px)' }}>
                  <p className="font-display text-3xl font-bold leading-none text-ink tabular-nums">
                    9.2
                  </p>
                  <p className="text-xs text-ink-muted mt-1.5">B.Sc. CGPA Honours</p>
                </div>
              </div>
            </Tilt3DCard>

            <Tilt3DCard maxTilt={6} glareOpacity={0.14} scale={1.015}>
              <div className="card-3d p-6 flex items-center gap-4 h-full preserve-3d">
                <span className="w-11 h-11 rounded-control bg-accent-soft border border-accent/25 text-accent inline-flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" strokeWidth={1.6} />
                </span>
                <div style={{ transform: 'translateZ(18px)' }}>
                  <p className="font-display text-3xl font-bold leading-none text-ink tabular-nums">
                    5+
                  </p>
                  <p className="text-xs text-ink-muted mt-1.5">Certificates</p>
                </div>
              </div>
            </Tilt3DCard>

            <Tilt3DCard maxTilt={6} glareOpacity={0.14} scale={1.015}>
              <div className="card-3d p-6 flex items-center gap-4 h-full preserve-3d">
                <span className="w-11 h-11 rounded-control bg-accent-soft border border-accent/25 text-accent inline-flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-5 h-5" strokeWidth={1.6} />
                </span>
                <div style={{ transform: 'translateZ(18px)' }}>
                  <p className="font-display text-lg font-bold leading-tight text-ink">
                    MCA Candidate
                  </p>
                  <p className="text-xs text-ink-muted mt-1 tabular-nums">
                    VRIT (2024 - 2026)
                  </p>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </Reveal3D>

        {/* Official Technology Logo Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {skillGroups.map((group, idx) => (
            <Reveal3D key={group.title} delay={idx * 0.08} className="h-full">
              <Tilt3DCard maxTilt={7} glareOpacity={0.13} scale={1.015}>
                <div className="card-3d p-6 h-full flex flex-col gap-5 preserve-3d">
                  <div
                    style={{ transform: 'translateZ(18px)' }}
                    className="flex items-start justify-between gap-3 pb-4 border-b border-line"
                  >
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink leading-snug">
                        {group.title}
                      </h3>
                      <p className="text-xs text-ink-muted mt-0.5">{group.subtitle}</p>
                    </div>
                    <span className="font-mono text-xs text-accent tabular-nums">
                      {group.index}
                    </span>
                  </div>

                  <div
                    style={{ transform: 'translateZ(14px)' }}
                    className="flex flex-wrap gap-2"
                  >
                    {group.items.map((item) => (
                      <div
                        key={item}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-control bg-raised border border-line hover:border-accent/40 transition-colors duration-150"
                      >
                        <TechLogo name={item} className="w-4 h-4 flex-shrink-0" />
                        <span className="text-xs font-medium text-ink leading-tight whitespace-nowrap">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>

        {/* Professional Strengths Strip */}
        <Reveal3D delay={0.12}>
          <div className="card-3d p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="font-mono text-xs text-accent tabular-nums">04</span>
              <h3 className="font-display text-base font-bold text-ink whitespace-nowrap">
                Professional Strengths
              </h3>
            </div>
            <div className="flex flex-wrap gap-2 min-w-0">
              {softSkills.map((s) => (
                <span
                  key={s}
                  className="text-xs font-medium px-3 py-1.5 rounded-full bg-raised border border-line text-ink-secondary"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal3D>

        <p className="mt-7 text-xs text-ink-muted flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-positive flex-shrink-0" strokeWidth={1.75} />
          <span>
            Certified in Java Full Stack Development, Spring Boot, React, and Database Systems.
          </span>
        </p>
      </div>
    </section>
  );
}
