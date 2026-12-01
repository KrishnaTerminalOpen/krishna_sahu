'use client';

import React, { useMemo, useRef, useState } from 'react';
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
import { ProjectCard } from './ProjectCard';
import { CaseStudyModal } from './CaseStudyModal';

export function ProjectsSection() {
  const { projects, personal } = PORTFOLIO_CONTENT;
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const normalizedProjects = useMemo(
    () => PROJECTS.map((project) => normalizeProject(project)),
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

  const handleOpenCaseStudy = (project: Project, opener: HTMLElement | null) => {
    triggerRef.current = opener;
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
        onSelect={setActiveCategory}
      />

      {filteredProjects.length > 0 ? (
        <motion.div
          key={activeCategory}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.18, ease: 'easeOut' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={handleOpenCaseStudy}
            />
          ))}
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
