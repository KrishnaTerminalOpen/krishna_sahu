'use client';

import React, { useState } from 'react';
import { PORTFOLIO_CONTENT } from '@/data/portfolio';
import { SectionHeader } from './SectionHeader';
import { ArrowUpRight, Award, ShieldCheck } from 'lucide-react';

export function CertificationsSection() {
  const { certifications } = PORTFOLIO_CONTENT;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCert = certifications.items[activeIndex] ?? certifications.items[0];

  if (!activeCert) return null;

  return (
    <section
      id="certifications"
      className="pt-14 sm:pt-16 pb-20 border-b border-border scroll-mt-20"
    >
      <SectionHeader
        number={certifications.sectionNumber}
        title={certifications.sectionTitle}
        labelClassName="text-lg sm:text-xl"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Column (5 cols): Interactive Credential Index */}
        <div className="lg:col-span-5 flex flex-col border-y border-border divide-y divide-border">
          {certifications.items.map((cert, index) => {
            const isActive = index === activeIndex;
            const num = String(index + 1).padStart(2, '0');

            return (
              <button
                key={cert.credentialId || index}
                type="button"
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                aria-pressed={isActive}
                className={`relative text-left px-4 py-4 flex items-start justify-between gap-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
                  isActive
                    ? 'bg-accent/[0.06]'
                    : 'bg-transparent hover:bg-foreground/[0.02] dark:hover:bg-white/[0.02]'
                }`}
              >
                {/* Left 3px active amber bar */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-[3px] bg-accent transition-transform duration-200 origin-top ${
                    isActive ? 'scale-y-100' : 'scale-y-0'
                  }`}
                />

                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                    <span className={isActive ? 'text-accent font-semibold' : 'text-subtle'}>
                      CERT. {num}
                    </span>
                    <span className="text-border" aria-hidden="true">/</span>
                    <span className="text-muted truncate">{cert.issuer}</span>
                  </div>

                  <div
                    className={`font-serif text-base sm:text-lg leading-snug transition-colors ${
                      isActive ? 'text-foreground' : 'text-foreground/75'
                    }`}
                  >
                    {cert.title}
                  </div>
                </div>

                <span
                  className={`font-mono text-[11px] shrink-0 pt-0.5 ${
                    isActive ? 'text-accent' : 'text-subtle'
                  }`}
                >
                  {cert.date}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Column (7 cols): Archival Certificate Plaque */}
        <div className="lg:col-span-7 flex">
          <article className="relative w-full rounded-2xl border border-border bg-surface p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-hidden">
            {/* Subtle architectural corner ticks */}
            <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-accent/45" />
            <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-accent/45" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b border-l border-accent/45" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-accent/45" />

            {/* Top Credential Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/70">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{activeCert.category}</span>
              </div>

              {activeCert.credentialId && (
                <span className="font-mono text-[11px] text-muted px-2.5 py-0.5 rounded border border-border bg-surface-elevated/60">
                  ID · {activeCert.credentialId}
                </span>
              )}
            </div>

            {/* Main Certificate Statement */}
            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-widest text-subtle">
                Issued by {activeCert.issuer} · {activeCert.date}
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-normal leading-tight tracking-tight">
                {activeCert.title}
              </h3>

              {activeCert.topics && activeCert.topics.length > 0 && (
                <div className="pt-2">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-subtle mb-2">
                    Verified Competencies
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeCert.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-2.5 py-1 rounded-md border border-border bg-surface-elevated/60 font-mono text-[11px] text-foreground/85 dark:text-muted"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Seal & Verify Action */}
            <div className="pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full border border-accent/35 bg-accent/10 flex items-center justify-center text-accent"
                >
                  <Award className="w-4 h-4" />
                </span>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted leading-tight">
                  <div>Authentic Credential</div>
                  <div className="text-subtle">{activeCert.issuer}</div>
                </div>
              </div>

              {activeCert.credentialUrl?.trim() && (
                <a
                  href={activeCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#e4a853] text-[#0c0d0f] hover:bg-[#b45309] hover:text-white font-mono text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>{certifications.verifyLabel} Credential</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
