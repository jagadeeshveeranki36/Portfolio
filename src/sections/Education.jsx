import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Reveal3D from '../components/Reveal3D';
import Tilt3DCard from '../components/Tilt3DCard';

gsap.registerPlugin(ScrollTrigger);

const educationData = [
  {
    index: '01',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Varaprasad Reddy Institute of Technology, Kantepudi',
    affiliation: 'Jawaharlal Nehru Technological University Kakinada (JNTUK)',
    duration: '2024 - 2026',
    grade: 'Pursuing',
    details:
      'Focusing on advanced computer application paradigms, database systems, architecture, design patterns, computer networks, and full-stack development methodologies.',
    current: true,
  },
  {
    index: '02',
    degree: 'Bachelor of Science (B.Sc.)',
    institution: 'Sir C.R. Reddy College (Autonomous), Eluru',
    affiliation: 'Adikavi Nannaya University',
    duration: '2021 - 2024',
    grade: 'CGPA 9.2',
    details:
      'Concentrated in Computer Science, Mathematics, and Physics. Graduated with honors, establishing core logic structures and algorithms.',
    current: false,
  },
  {
    index: '03',
    degree: 'Intermediate Education (MPC)',
    institution: 'NRI Junior College, Eluru',
    affiliation: 'Board of Intermediate Education, AP',
    duration: '2019 - 2021',
    grade: 'CGPA 8.2',
    details:
      'Completed foundational coursework in Mathematics, Physics, and Chemistry (MPC) to establish strong mathematical capabilities.',
    current: false,
  },
  {
    index: '04',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Sri Vidyanilayam High School, Vidyanagar',
    affiliation: 'Board of Secondary Education, AP',
    duration: '2018 - 2019',
    grade: 'CGPA 8.8',
    details:
      'Completed general education with high distinction in Mathematics and Science disciplines.',
    current: false,
  },
];

export default function Education() {
  const sectionRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bar = progressBarRef.current;
    if (!section || !bar) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      gsap.set(bar, { scaleX: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 65%',
            scrub: 0.4,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="py-16 sm:py-20 md:py-28 border-t border-line relative"
    >
      <div className="section-wrap">
        <div className="section-heading relative">
          <div>
            <span className="section-kicker">05 · Background</span>
            <h2 className="section-title">Education</h2>
          </div>

          {/* Horizontal GSAP ScrollTrigger scrubbed progress rule */}
          <div
            ref={progressBarRef}
            aria-hidden="true"
            className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-accent origin-left"
          />
        </div>

        {/* 2x2 Interactive 3D Academic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationData.map((item, idx) => (
            <Reveal3D key={item.degree} delay={idx * 0.06} className="h-full">
              <Tilt3DCard maxTilt={6} glareOpacity={0.14} scale={1.015}>
                <article className="card-3d p-5 sm:p-6 md:p-7 h-full flex flex-col justify-between gap-5 preserve-3d">
                  <div className="space-y-3">
                    <div
                      style={{ transform: 'translateZ(20px)' }}
                      className="flex flex-wrap items-center justify-between gap-2"
                    >
                      <span className="font-mono text-xs font-medium text-accent tabular-nums">
                        {item.index} · {item.duration}
                      </span>
                      <span
                        className={`font-mono text-xs font-medium px-2.5 py-1 rounded-tag border tabular-nums ${
                          item.current
                            ? 'bg-accent-soft text-accent border-accent/25'
                            : 'bg-raised text-ink-secondary border-line'
                        }`}
                      >
                        {item.grade}
                      </span>
                    </div>

                    <h3
                      style={{ transform: 'translateZ(18px)' }}
                      className="font-display text-xl font-bold text-ink leading-snug"
                    >
                      {item.degree}
                    </h3>

                    <p
                      style={{ transform: 'translateZ(12px)' }}
                      className="text-sm text-ink-secondary leading-relaxed"
                    >
                      {item.details}
                    </p>
                  </div>

                  <div
                    style={{ transform: 'translateZ(14px)' }}
                    className="pt-4 border-t border-line space-y-0.5"
                  >
                    <p className="text-sm font-semibold text-ink leading-snug">
                      {item.institution}
                    </p>
                    <p className="text-xs text-ink-muted">{item.affiliation}</p>
                  </div>
                </article>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>
      </div>
    </section>
  );
}
