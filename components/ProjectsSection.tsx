'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/portfolio';
import {
  PROJECTS,
  normalizeProject,
  type Project,
} from '@/data/projects';
import { SectionHeader } from './SectionHeader';
import { ProjectRow } from './ProjectRow';
import { CaseStudyModal } from './CaseStudyModal';

export function ProjectsSection() {
  const { projects, personal } = PORTFOLIO_CONTENT;
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [supportsHover, setSupportsHover] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setSupportsHover(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const normalizedProjects = useMemo(
    () => PROJECTS.map((project, idx) => normalizeProject(project, idx)),
    []
  );

  const handleToggleRow = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleOpenCaseStudy = (project: Project, opener: HTMLElement | null) => {
    triggerRef.current = opener;
    setExpandedId(project.id);
    setSelectedProject(project);
  };

  const handleCloseCaseStudy = () => {
    setSelectedProject(null);
  };

  const handleNavigateCaseStudy = (direction: 'prev' | 'next') => {
    if (!selectedProject || normalizedProjects.length <= 1) return;
    const currentIndex = normalizedProjects.findIndex(
      (item) => item.id === selectedProject.id
    );
    if (currentIndex === -1) return;

    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % normalizedProjects.length
        : (currentIndex - 1 + normalizedProjects.length) % normalizedProjects.length;
    setSelectedProject(normalizedProjects[nextIndex]);
  };

  return (
    <section
      id="projects"
      className="pt-14 sm:pt-16 pb-16 sm:pb-20 border-b border-border scroll-mt-20"
    >
      <SectionHeader
        number={projects.sectionNumber}
        title={projects.sectionTitle}
        labelClassName="text-lg sm:text-xl"
        className="mb-6 pb-4"
        rightAction={
          <div className="inline-flex items-center gap-2.5">
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs sm:text-sm text-accent hover:text-accent-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              <span>{projects.viewAllGitHubLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GitHub profile"
              title="GitHub"
              className="w-8 h-8 rounded-full border border-border bg-surface flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        }
      />

      <div className="w-full">
        {normalizedProjects.map((project) => {
          const isOpen =
            expandedId === project.id ||
            (supportsHover && hoveredId === project.id);

          return (
            <ProjectRow
              key={project.id}
              project={project}
              isOpen={isOpen}
              supportsHover={supportsHover}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() =>
                setHoveredId((cur) => (cur === project.id ? null : cur))
              }
              onToggle={() => handleToggleRow(project.id)}
              onReadCaseStudy={handleOpenCaseStudy}
            />
          );
        })}
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={handleCloseCaseStudy}
        onNavigate={handleNavigateCaseStudy}
        canNavigate={normalizedProjects.length > 1}
        returnFocusTo={triggerRef.current}
      />
    </section>
  );
}
