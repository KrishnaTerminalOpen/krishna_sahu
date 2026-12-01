'use client';

import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project, triggerEl: HTMLElement | null) => void;
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const visibleTech = project.tech.slice(0, 3);
  const extraCount = Math.max(0, project.tech.length - visibleTech.length);
  const hasRepo = Boolean(project.repoUrl?.trim());

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(project, e.currentTarget);
    }
  };

  return (
    <article
      tabIndex={0}
      aria-label={`Read case study for ${project.title}`}
      onClick={(e) => onOpen(project, e.currentTarget)}
      onKeyDown={handleCardKeyDown}
      className="group rounded-xl border border-border bg-surface p-5 flex flex-col justify-between gap-3.5 min-h-[208px] cursor-pointer transition-all duration-200 motion-reduce:transition-none hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div className="space-y-2.5">
        {/* Top row: Category + Year */}
        <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
          <span className="uppercase tracking-wider text-accent font-medium truncate">
            {project.category}
          </span>
          <span className="text-muted shrink-0">{project.year}</span>
        </div>

        {/* Short project name */}
        <h3 className="font-serif text-[18px] sm:text-[19px] font-medium text-foreground leading-snug tracking-tight group-hover:text-accent transition-colors duration-150 motion-reduce:transition-none">
          {project.name}
        </h3>

        {/* Single mono metric line */}
        {project.metric && (
          <p className="font-mono text-xs text-foreground/80 truncate">
            {project.metric}
          </p>
        )}

        {/* Up to 3 tech pills + overflow count */}
        {visibleTech.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {visibleTech.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded border border-border bg-surface-elevated/60 font-mono text-[10px] text-foreground/80 dark:text-muted"
              >
                {tech}
              </span>
            ))}
            {extraCount > 0 && (
              <span className="px-2 py-0.5 rounded border border-border bg-surface-elevated/40 font-mono text-[10px] text-muted">
                +{extraCount}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Bottom row: Case Study CTA + GitHub link */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(project, e.currentTarget);
          }}
          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded transition-colors duration-150 motion-reduce:transition-none"
        >
          <span>Read Case Study</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        {hasRepo && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`View ${project.name} repository on GitHub`}
            title="View on GitHub"
            className="w-8 h-8 rounded-lg border border-border bg-surface-elevated/60 flex items-center justify-center text-muted hover:text-foreground hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-150 motion-reduce:transition-none shrink-0"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
