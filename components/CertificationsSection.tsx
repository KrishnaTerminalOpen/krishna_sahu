'use client';

import React from 'react';
import { PORTFOLIO_CONTENT } from '@/data/portfolio';
import { SectionHeader } from './SectionHeader';
import { ArrowUpRight, Award } from 'lucide-react';

export function CertificationsSection() {
  const { certifications } = PORTFOLIO_CONTENT;

  return (
    <section id="certifications" className="pt-14 sm:pt-16 pb-10 sm:pb-12 border-b border-border scroll-mt-20">
      <SectionHeader
        number={certifications.sectionNumber}
        title={certifications.sectionTitle}
        labelClassName="text-lg sm:text-xl"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certifications.items.map((cert, index) => (
          <article
            key={cert.credentialId || index}
            className="group rounded-xl border border-border bg-surface p-5 flex flex-col justify-between gap-4 hover:border-accent/55 transition-colors duration-200"
          >
            <div className="space-y-3">
              {/* Top row: Icon + Category + Year */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-lg border border-accent/25 bg-accent/10 flex items-center justify-center text-accent shrink-0"
                  >
                    <Award className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent truncate">
                    {cert.category}
                  </span>
                </div>
                <span className="font-mono text-xs text-muted shrink-0">
                  {cert.date}
                </span>
              </div>

              {/* Title & Issuer */}
              <div>
                <h4 className="font-serif text-lg sm:text-xl text-foreground font-normal leading-snug group-hover:text-accent transition-colors">
                  {cert.title}
                </h4>
                <p className="font-mono text-xs text-muted mt-1">
                  {cert.issuer}
                </p>
              </div>

              {/* Topic Tags */}
              {cert.topics && cert.topics.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {cert.topics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-0.5 rounded border border-border bg-surface-elevated/60 font-mono text-[10px] text-foreground/80 dark:text-muted"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Footer: Credential ID & Verify Link */}
            <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] text-subtle truncate">
                {cert.credentialId ? `ID · ${cert.credentialId}` : 'Verified Credential'}
              </span>

              {cert.credentialUrl?.trim() && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent hover:text-foreground transition-colors shrink-0"
                >
                  <span>{certifications.verifyLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
