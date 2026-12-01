'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/portfolio';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  normalizeProject,
  type Project,
} from '@/data/projects';
import { SectionHeader } from './SectionHeader';
import { ProjectFilters } from './ProjectFilters';
import { ProjectRow } from './ProjectRow';
import { CaseStudyModal } from './CaseStudyModal';

export function ProjectsSection() {
  const { projects, personal } = PORTFOLIO_CONTENT;
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>('All');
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

  const categories = useMemo(() => {
    const base = [...PROJECT_CATEGORIES] as string[];
    for (const project of normalizedProjects) {
      if (!base.includes(project.category)) {
        base.push(project.category);
      }
    }
    return base;
  }, [normalizedProjects]);

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? normalizedProjects
        : normalizedProjects.filter((project) => project.category === activeCategory),
    [activeCategory, normalizedProjects]
  );

  const handleSelectCategory = (category: string) => {
    setActiveCategory(category);
    setExpandedId(null);
    setHoveredId(null);
  };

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
    if (!selectedProject || filteredProjects.length <= 1) return;
    const currentIndex = filteredProjects.findIndex(
      (item) => item.id === selectedProject.id
    );
    if (currentIndex === -1) return;

    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % filteredProjects.length
        : (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIndex]);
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
        rightAction={
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs sm:text-sm text-accent hover:text-accent-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            <span>{projects.viewAllGitHubLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        }
      />

      <ProjectFilters
        categories={categories}
        activeCategory={activeCategory}
        onSelect={handleSelectCategory}
      />

      {filteredProjects.length > 0 ? (
        <motion.div
          key={activeCategory}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion ? { duration: 0 } : { duration: 0.2, ease: 'easeOut' }
          }
          className="w-full"
        >
          {filteredProjects.map((project) => {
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
        </motion.div>
      ) : (
        <div className="rounded-xl border border-border bg-surface/60 py-10 text-center text-xs font-mono text-muted">
          {projects.labels.emptyState}
        </div>
      )}

      <CaseStudyModal
        project={selectedProject}
        onClose={handleCloseCaseStudy}
        onNavigate={handleNavigateCaseStudy}
        canNavigate={filteredProjects.length > 1}
        returnFocusTo={triggerRef.current}
      />
    </section>
  );
}
