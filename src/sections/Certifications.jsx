import React from 'react';
import { Check } from 'lucide-react';
import Reveal3D from '../components/Reveal3D';
import Tilt3DCard from '../components/Tilt3DCard';
import CertSeal from '../components/CertSeal';

const certifications = [
  {
    title: 'Java Full Stack Development',
    provider: 'OTP Technologies & Pvt Ltd',
    description:
      'Comprehensive certification covering Core Java, OOPs paradigms, Spring Boot microservices, Hibernate/JPA, and full-stack integration.',
  },
  {
    title: 'Graphic Designing Course',
    provider: 'Co Skills',
    description:
      'Practical training on layouts, visual storytelling, design principles, and modern typography guidelines.',
  },
  {
    title: 'Artificial Intelligence Introduction',
    provider: 'Great Learning',
    description:
      'Foundational introduction to AI models, machine learning concepts, neural network architectures, and automation.',
  },
  {
    title: 'Database & SQL for Backend Engineers',
    provider: 'IBM',
    description:
      'Relational database schema design, normalization, complex SQL joins, indexing, and transactional integrity.',
  },
  {
    title: 'Workshop on Enterprise Web Applications',
    provider: 'APSDC',
    description:
      'Hands-on practical workshop exploring enterprise backend architecture, REST APIs, and modern deployment pipelines.',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-16 sm:py-20 md:py-28 border-t border-line relative">
      <div className="section-wrap">
        <div className="section-heading">
          <div>
            <span className="section-kicker">06 · Credentials</span>
            <h2 className="section-title">Certifications</h2>
          </div>
        </div>

        {/* Full-Width Executive Credential Rows with Custom Brand Seals */}
        <div className="space-y-4">
          {certifications.map((cert, idx) => (
            <Reveal3D key={cert.title} delay={idx * 0.04}>
              <Tilt3DCard maxTilt={3.5} glareOpacity={0.1} scale={1.008}>
                <article className="card-3d px-5 sm:px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 preserve-3d">
                  <div
                    style={{ transform: 'translateZ(18px)' }}
                    className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 min-w-0 flex-1"
                  >
                    <CertSeal provider={cert.provider} />
                    <div className="min-w-0 space-y-1">
                      <h3 className="font-display text-base sm:text-lg font-bold text-ink leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{ transform: 'translateZ(14px)' }}
                    className="flex md:flex-col items-center md:items-end justify-between flex-wrap gap-1.5 md:min-w-[168px] lg:min-w-[195px] flex-shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-line"
                  >
                    <span className="font-mono text-xs text-ink-muted text-right">
                      {cert.provider}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-positive">
                      <Check className="w-3.5 h-3.5" strokeWidth={2} />
                      Verified Credential
                    </span>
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
