'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  X,
  ExternalLink,
  Github,
  Sparkles,
  AlertCircle,
  Cpu,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/portfolio';
import type { Project } from '@/data/projects';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
  canNavigate?: boolean;
  returnFocusTo?: HTMLElement | null;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
  canNavigate = false,
  returnFocusTo,
}: CaseStudyModalProps) {
  const { labels } = PORTFOLIO_CONTENT.projects;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const previousActiveRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const onNavigateRef = useRef(onNavigate);
  const canNavigateRef = useRef(canNavigate);
  const returnFocusRef = useRef(returnFocusTo);
  const [entered, setEntered] = useState(false);

  onCloseRef.current = onClose;
  onNavigateRef.current = onNavigate;
  canNavigateRef.current = canNavigate;
  returnFocusRef.current = returnFocusTo;

  const isOpen = Boolean(project);

  useEffect(() => {
    if (!isOpen) {
      setEntered(false);
      return;
    }

    previousActiveRef.current =
      returnFocusRef.current || (document.activeElement as HTMLElement | null);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const raf = requestAnimationFrame(() => {
      setEntered(true);
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (canNavigateRef.current && onNavigateRef.current) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          onNavigateRef.current('prev');
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          onNavigateRef.current('next');
          return;
        }
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      const targetToFocus = returnFocusRef.current || previousActiveRef.current;
      if (targetToFocus && typeof targetToFocus.focus === 'function') {
        requestAnimationFrame(() => targetToFocus.focus());
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  if (!project) return null;

  const hasProblem = Boolean(project.problem?.trim());
  const hasMethodology = Boolean(project.methodology?.trim());
  const hasResults = Boolean(project.results?.trim());
  const hasRepo = Boolean(project.repoUrl?.trim());
  const hasLive = Boolean(project.liveUrl?.trim());
  const hasImage = Boolean(project.image?.trim());

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/70 dark:bg-background/85 backdrop-blur-md transition-opacity duration-200 motion-reduce:transition-none ${
        entered ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className={`relative w-full max-w-[720px] max-h-[90vh] flex flex-col rounded-t-2xl sm:rounded-2xl border border-border bg-surface shadow-2xl overflow-hidden transition-all duration-200 motion-reduce:transition-none ${
          entered ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-2'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="shrink-0 flex items-center justify-between gap-3 px-6 py-4 border-b border-border bg-surface-elevated/40">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs text-accent uppercase tracking-wider truncate">
              {project.category}
            </span>
            <span className="text-border" aria-hidden="true">·</span>
            <span className="font-mono text-xs text-muted shrink-0">
              {project.year}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {canNavigate && onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  aria-label="Previous project"
                  title="Previous project (Left Arrow)"
                  className="p-1.5 rounded-md text-muted hover:text-foreground hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  aria-label="Next project"
                  title="Next project (Right Arrow)"
                  className="p-1.5 rounded-md text-muted hover:text-foreground hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            <button
              ref={closeButtonRef}
              onClick={onClose}
              type="button"
              className="p-1.5 rounded-md text-muted hover:text-foreground hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div ref={bodyRef} className="flex-1 min-h-0 overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Optional 16:9 Screenshot */}
          {hasImage && (
            <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-border bg-surface-elevated/40">
              <Image
                src={project.image!}
                alt={`${project.title} preview`}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 680px"
                className="object-cover object-top"
              />
            </div>
          )}

          {/* Metric Pill, Serif Title & Short Description */}
          <div>
            {project.metric?.trim() && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/30 font-mono text-xs text-accent mb-4">
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{project.metric}</span>
              </div>
            )}
            <h3
              id="case-study-title"
              className="font-serif text-2xl sm:text-4xl text-foreground font-normal tracking-tight leading-tight"
            >
              {project.title}
            </h3>
            {project.description?.trim() && (
              <p className="mt-3 text-muted text-sm sm:text-base font-light leading-relaxed">
                {project.description}
              </p>
            )}
          </div>

          {/* Problem Statement */}
          {hasProblem && (
            <div className="rounded-xl border border-border/80 bg-surface-elevated/50 p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-wider mb-2">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{labels.modalProblem}</span>
              </div>
              <p className="font-sans text-sm sm:text-base text-foreground/90 font-light leading-relaxed">
                {project.problem}
              </p>
            </div>
          )}

          {/* Methodology & Technical Architecture */}
          {hasMethodology && (
            <div className="rounded-xl border border-border/80 bg-surface-elevated/50 p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-wider mb-2">
                <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{labels.modalApproach}</span>
              </div>
              <p className="font-sans text-sm sm:text-base text-foreground/90 font-light leading-relaxed">
                {project.methodology}
              </p>
            </div>
          )}

          {/* Verified Results & Quantifiable Impact */}
          {hasResults && (
            <div className="rounded-xl border border-accent/25 bg-accent/5 p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-wider mb-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{labels.modalResults}</span>
              </div>
              <p className="font-sans text-sm sm:text-base text-foreground font-light leading-relaxed">
                {project.results}
              </p>
            </div>
          )}

          {/* All Tech Stack Tags */}
          {project.tech.length > 0 && (
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-subtle mb-3">
                {labels.modalTech}
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md border border-border bg-surface text-xs font-mono text-foreground/80 dark:text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer Links */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-border bg-surface-elevated/50">
          <div className="flex flex-wrap items-center gap-3">
            {hasRepo && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-surface text-foreground font-mono text-xs hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>{labels.modalSource}</span>
              </a>
            )}
            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-foreground text-background font-mono text-xs hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-opacity"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{labels.modalLive}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            type="button"
            className="text-xs font-mono text-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1.5 py-1"
          >
            Close Esc
          </button>
        </div>
      </div>
    </div>
  );
}
