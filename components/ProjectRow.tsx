'use client';

import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/data/projects';

interface ProjectRowProps {
  project: Project;
  isOpen: boolean;
  supportsHover: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onToggle: () => void;
  onReadCaseStudy: (project: Project, triggerEl: HTMLElement | null) => void;
}

export function ProjectRow({
  project,
  isOpen,
  supportsHover,
  onMouseEnter,
  onMouseLeave,
  onToggle,
  onReadCaseStudy,
}: ProjectRowProps) {
  const visibleTech = project.tech.slice(0, 4);
  const hasRepo = Boolean(project.repoUrl?.trim());
  const hasHeroMetric = Boolean(project.metricShort?.trim());

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle();
    }
  };

  const handleOpenRepo = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!project.repoUrl) return;
    window.open(project.repoUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      aria-label={`${project.name}, ${project.category} ${project.year}. ${
        isOpen ? 'Collapse details' : 'Expand details'
      }`}
      onMouseEnter={supportsHover ? onMouseEnter : undefined}
      onMouseLeave={supportsHover ? onMouseLeave : undefined}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      className={`relative group border-t first:border-t-0 border-border last:border-b px-4 sm:px-6 py-4 sm:py-5 cursor-pointer transition-colors duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
        isOpen ? 'bg-accent/[0.045]' : 'bg-transparent'
      }`}
    >
      {/* Left 3px amber bar scaling in from top to bottom */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 bottom-0 w-[3px] bg-accent origin-top transition-transform duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? 'scale-y-100' : 'scale-y-0'
        }`}
      />

      {/* Primary Row Content */}
      <div className="flex items-center justify-between gap-3 sm:gap-4 min-w-0">
        <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0 flex-1">
          {/* Outlined FIG Number */}
          <span
            aria-hidden="true"
            className="w-[32px] sm:w-[44px] shrink-0 font-mono text-[24px] sm:text-[30px] font-bold leading-none select-none tabular-nums transition-colors duration-300 motion-reduce:transition-none"
            style={{
              color: isOpen ? 'var(--accent)' : 'transparent',
              WebkitTextStroke: isOpen
                ? '1px var(--accent)'
                : '1px var(--text-muted)',
            }}
          >
            {project.number}
          </span>

          {/* Serif Name + Category/Year (+ Mobile Metric) */}
          <div className="min-w-0 flex-1">
            <h3
              className={`font-serif text-[21px] sm:text-[24px] font-normal text-foreground leading-tight tracking-tight transition-transform duration-300 ease-out motion-reduce:transition-none truncate ${
                isOpen ? 'translate-x-1.5' : 'translate-x-0'
              }`}
            >
              {project.name}
            </h3>

            <div className="font-mono text-[11px] uppercase tracking-wider text-muted mt-1 truncate">
              {project.category} <span aria-hidden="true">·</span> {project.year}
            </div>

            {/* Mobile Hero Metric (<640px) */}
            {hasHeroMetric && (
              <div className="sm:hidden mt-2 flex items-baseline gap-2 min-w-0">
                <span className="font-mono text-[22px] font-medium text-accent leading-none tabular-nums">
                  {project.metricShort}
                </span>
                {project.metricLabel && (
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted truncate">
                    {project.metricLabel}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Desktop Hero Metric + Decorative Mini Bars */}
        {hasHeroMetric && (
          <div className="hidden sm:flex flex-col items-end shrink-0 mr-2">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-[28px] md:text-[30px] font-medium text-accent leading-none tabular-nums">
                {project.metricShort}
              </span>
              {project.metricLabel && (
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {project.metricLabel}
                </span>
              )}
            </div>

            <div
              aria-hidden="true"
              className="flex items-end gap-[3px] h-[22px] mt-1.5"
            >
              {project.spark.map((height, idx) => (
                <span
                  key={idx}
                  className={`w-[5px] rounded-[1px] transition-colors duration-300 motion-reduce:transition-none ${
                    isOpen
                      ? 'bg-accent'
                      : 'bg-foreground/25 dark:bg-white/25'
                  }`}
                  style={{ height: `${height}px` }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Arrow Circle */}
        <span
          aria-hidden="true"
          className={`w-[34px] h-[34px] rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ease-out motion-reduce:transition-none ${
            isOpen
              ? 'border-accent bg-accent text-[#0c0d0f] rotate-45'
              : 'border-border text-muted bg-transparent rotate-0'
          }`}
        >
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>

      {/* Expandable Detail Panel aligned under Name */}
      <div
        aria-hidden={!isOpen}
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? 'max-h-[340px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="pt-3.5 pb-1 pl-0 sm:pl-[60px] space-y-3">
          {project.description && (
            <p className="font-sans text-[13px] text-muted leading-relaxed max-w-[440px]">
              {project.description}
            </p>
          )}

          {visibleTech.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {visibleTech.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded border border-border bg-surface-elevated/70 font-mono text-[10px] text-foreground/85 dark:text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              tabIndex={isOpen ? 0 : -1}
              onClick={(e) => {
                e.stopPropagation();
                onReadCaseStudy(project, e.currentTarget);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#e4a853] text-[#0c0d0f] hover:bg-[#b45309] hover:text-white font-mono text-xs font-medium transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Read Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {hasRepo && (
              <button
                type="button"
                tabIndex={isOpen ? 0 : -1}
                onClick={handleOpenRepo}
                aria-label={`View ${project.name} repository on GitHub`}
                title="View on GitHub"
                className="w-8 h-8 rounded-lg border border-border bg-surface-elevated/60 flex items-center justify-center text-muted hover:text-foreground hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-200 motion-reduce:transition-none"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
