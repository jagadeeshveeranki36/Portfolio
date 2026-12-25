import React from 'react';
import { Award, BrainCircuit, Code2, PenTool } from 'lucide-react';

export default function CertSeal({ provider }) {
  const key = provider.toLowerCase();

  if (key.includes('ibm')) {
    return (
      <div
        className="h-10 px-3 rounded-control bg-ibm-soft border border-ibm-border inline-flex items-center justify-center flex-shrink-0"
        aria-label="IBM seal"
      >
        {/* Clean IBM 8-bar striped typographic mark */}
        <svg viewBox="0 0 64 26" className="h-4 w-auto" fill="none" aria-hidden="true">
          <text
            x="32"
            y="21"
            textAnchor="middle"
            fontFamily="Inter, Arial, sans-serif"
            fontWeight="800"
            fontSize="24"
            letterSpacing="2"
            fill="var(--ibm-blue)"
          >
            IBM
          </text>
          <rect x="0" y="6.5" width="64" height="1.3" fill="var(--surface)" />
          <rect x="0" y="10.5" width="64" height="1.3" fill="var(--surface)" />
          <rect x="0" y="14.5" width="64" height="1.3" fill="var(--surface)" />
          <rect x="0" y="18.5" width="64" height="1.3" fill="var(--surface)" />
        </svg>
      </div>
    );
  }

  if (key.includes('otp')) {
    return (
      <div className="h-10 px-3 rounded-control bg-accent-soft border border-accent/25 text-accent inline-flex items-center gap-2 flex-shrink-0">
        <Code2 className="w-4 h-4" strokeWidth={1.75} />
        <span className="font-mono text-xs font-semibold tracking-tight">OTP</span>
      </div>
    );
  }

  if (key.includes('co skills')) {
    return (
      <div className="h-10 px-3 rounded-control bg-raised border border-line-strong text-ink inline-flex items-center gap-2 flex-shrink-0">
        <PenTool className="w-4 h-4 text-accent" strokeWidth={1.75} />
        <span className="font-display text-xs font-bold tracking-tight">CS</span>
      </div>
    );
  }

  if (key.includes('great learning')) {
    return (
      <div className="h-10 px-3 rounded-control bg-raised border border-line-strong text-ink inline-flex items-center gap-2 flex-shrink-0">
        <BrainCircuit className="w-4 h-4 text-accent" strokeWidth={1.75} />
        <span className="font-display text-xs font-bold tracking-tight">GL</span>
      </div>
    );
  }

  return (
    <div className="h-10 px-3 rounded-control bg-raised border border-line-strong text-ink inline-flex items-center gap-2 flex-shrink-0">
      <Award className="w-4 h-4 text-accent" strokeWidth={1.75} />
      <span className="font-mono text-xs font-semibold tracking-tight">APSDC</span>
    </div>
  );
}
