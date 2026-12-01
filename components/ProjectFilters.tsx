'use client';

import React from 'react';

interface ProjectFiltersProps {
  categories: readonly string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

export function ProjectFilters({
  categories,
  activeCategory,
  onSelect,
}: ProjectFiltersProps) {
  return (
    <div
      className="flex flex-wrap items-center gap-2 mb-6"
      role="group"
      aria-label="Filter projects by category"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(category)}
            className={`px-3 py-1.5 rounded-lg border font-mono text-[11px] uppercase tracking-wider transition-all duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              isActive
                ? 'border-accent text-accent bg-accent/10'
                : 'border-foreground/20 dark:border-white/20 text-foreground/80 dark:text-zinc-300 bg-surface/60 hover:border-foreground/45 dark:hover:border-white/40 hover:text-foreground'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
