import React from 'react';
import { GraduationCap, Globe2, Layers } from 'lucide-react';
import Reveal3D from '../components/Reveal3D';
import Tilt3DCard from '../components/Tilt3DCard';

const facts = [
  {
    num: '01',
    title: 'Academic Foundation',
    Icon: GraduationCap,
    description:
      'Currently pursuing MCA at VRIT (JNTUK, 2024-2026). Graduated B.Sc. with a 9.2 CGPA from Sir C.R. Reddy College, establishing strong database and logic fundamentals.',
  },
  {
    num: '02',
    title: 'Relocatable / Remote',
    Icon: Globe2,
    description:
      'Based in Eluru, Andhra Pradesh, India. Prepared for remote team workflows, structured collaboration, or relocating to development hubs.',
  },
  {
    num: '03',
    title: 'Design-Code Union',
    Icon: Layers,
    description:
      'Certified in graphic design. I bridge enterprise backend logic (Java/Spring Boot) with visually cohesive layouts and fluid interactive transitions.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-28 border-t border-line relative">
      <div className="section-wrap">
        <div className="section-heading">
          <div>
            <span className="section-kicker">02 · Profile</span>
            <h2 className="section-title">About</h2>
          </div>
        </div>

        {/* Full-Width Executive Statement & Two-Column Narrative */}
        <Reveal3D>
          <div className="card-3d p-5 sm:p-7 md:p-10 mb-6 sm:mb-8 space-y-6 sm:space-y-8">
            <p className="font-display text-xl sm:text-3xl md:text-[34px] font-semibold leading-[1.24] tracking-[-0.025em] text-ink max-w-[34ch]">
              “I believe in writing code that is as secure and reliable as it is visually precise.”
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 text-[15px] text-ink-secondary leading-[1.72] pt-6 border-t border-line">
              <div className="space-y-4">
                <p>
                  I am Jagadeesh Veeranki, a Master of Computer Applications (MCA) student at Varaprasad Reddy Institute of Technology (VRIT), Guntur. I specialize in building robust enterprise full-stack applications with Java, Spring Boot, and React, planning structured relational databases, and crafting modern user interfaces.
                </p>
                <div className="flex items-center gap-2.5 text-xs font-mono text-accent pt-1">
                  <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                  <span>Adaptable · Detail-Oriented · Creative</span>
                </div>
              </div>

              <div className="space-y-4">
                <p>
                  My coding journey focuses on building applications that solve real-world problems with scalable architecture. Whether designing microservices with Spring Boot and Spring Security (JWT, role-based access control, secure REST endpoints) or crafting reactive frontends with state management and dynamic visual dashboards, I prioritize clean architecture, rock-solid security, and seamless usability.
                </p>
                <p>
                  Complementing my technical capabilities is a certified background in Graphic Design. This allows me to approach development from a visual standpoint—designing clean grids, respecting whitespace, and incorporating micro-interactions that elevate user experiences from ordinary to crafted.
                </p>
              </div>
            </div>
          </div>
        </Reveal3D>

        {/* Three Horizontal Equal-Height 3D Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {facts.map((fact, idx) => {
            const Icon = fact.Icon;
            return (
              <Reveal3D key={fact.num} delay={idx * 0.08} className="h-full">
                <Tilt3DCard maxTilt={8} glareOpacity={0.14} scale={1.018}>
                  <div className="card-3d p-6 h-full flex flex-col gap-4 preserve-3d">
                    <div
                      style={{ transform: 'translateZ(20px)' }}
                      className="flex items-center justify-between"
                    >
                      <span className="w-10 h-10 rounded-control bg-accent-soft border border-accent/25 text-accent inline-flex items-center justify-center">
                        <Icon className="w-5 h-5" strokeWidth={1.6} />
                      </span>
                      <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                        {fact.num}
                      </span>
                    </div>

                    <div style={{ transform: 'translateZ(16px)' }} className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-ink">
                        {fact.title}
                      </h3>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {fact.description}
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
