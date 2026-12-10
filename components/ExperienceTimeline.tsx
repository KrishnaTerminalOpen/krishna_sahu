'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_CONTENT } from '@/data/portfolio';
import { SectionHeader } from './SectionHeader';

export function ExperienceTimeline() {
  const { education } = PORTFOLIO_CONTENT;
  const shouldReduceMotion = useReducedMotion();
  const [hoveredStop, setHoveredStop] = useState<1 | 2 | null>(null);

  return (
    <section
      id="education"
      className="pt-14 sm:pt-16 pb-10 sm:pb-12 border-b border-border scroll-mt-20"
    >
      <SectionHeader
        number={education.sectionNumber}
        title={education.sectionTitle}
        labelClassName="text-lg sm:text-xl"
      />

      {/* Desktop Roadmap (>= 768px) */}
      <div className="hidden md:block">
        <div className="relative w-full max-w-[784px] h-[360px] mx-auto">
          <svg
            viewBox="0 0 784 360"
            fill="none"
            aria-hidden="true"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <mask id="roadmap-path-reveal">
                {shouldReduceMotion ? (
                  <rect x="0" y="0" width="784" height="360" fill="white" />
                ) : (
                  <motion.rect
                    x="0"
                    y="0"
                    height="360"
                    fill="white"
                    initial={{ width: 0 }}
                    whileInView={{ width: 784 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 1.5, ease: 'easeInOut' }}
                  />
                )}
              </mask>
            </defs>

            {/* Dashed Winding Path */}
            <path
              d="M40 300 C300 300 200 80 460 80 S700 80 770 30"
              stroke="#e0a44c"
              strokeWidth="4"
              strokeDasharray="10 10"
              strokeLinecap="round"
              mask="url(#roadmap-path-reveal)"
            />

            {/* Dot 1 (40, 300) */}
            <g
              style={{
                transformOrigin: '40px 300px',
                transform: hoveredStop === 1 ? 'scale(1.18)' : 'scale(1)',
                transition: shouldReduceMotion ? 'none' : 'transform 200ms ease-out',
              }}
            >
              <circle
                cx="40"
                cy="300"
                r="14"
                fill="#f2f0ea"
                stroke="var(--border-color)"
                strokeWidth="1.5"
              />
            </g>

            {/* Dot 2 (460, 80) with soft pulsing glow */}
            <g
              style={{
                transformOrigin: '460px 80px',
                transform: hoveredStop === 2 ? 'scale(1.18)' : 'scale(1)',
                transition: shouldReduceMotion ? 'none' : 'transform 200ms ease-out',
              }}
            >
              {!shouldReduceMotion && (
                <motion.circle
                  cx="460"
                  cy="80"
                  r="14"
                  fill="#e0a44c"
                  initial={{ opacity: 0.45, scale: 1 }}
                  animate={{ opacity: [0.45, 0, 0.45], scale: [1, 1.85, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: '460px 80px' }}
                />
              )}
              <circle
                cx="460"
                cy="80"
                r="14"
                fill="#e0a44c"
              />
            </g>
          </svg>

          {/* Stop 1: B.Sc. IT */}
          <motion.div
            onMouseEnter={() => setHoveredStop(1)}
            onMouseLeave={() => setHoveredStop(null)}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: 0.1, ease: 'easeOut' }
            }
            style={{ left: 0, top: 40, width: 230 }}
            className={`absolute space-y-1.5 cursor-default transition-opacity duration-200 ${
              hoveredStop === 2 ? 'opacity-70' : 'opacity-100'
            }`}
          >
            <div className="font-mono text-xs text-accent">
              2022 – 2025 &middot; CGPA 8.9/10
            </div>
            <h3
              className={`font-serif text-xl leading-snug tracking-tight transition-colors duration-200 ${
                hoveredStop === 1 ? 'text-accent' : 'text-foreground'
              }`}
            >
              Bachelor of Science in Information Technology (B.Sc. IT)
            </h3>
            <p
              className={`font-mono text-xs leading-relaxed transition-colors duration-200 ${
                hoveredStop === 1 ? 'text-foreground/85' : 'text-muted'
              }`}
            >
              L S Raheja College, Mumbai University
            </p>
          </motion.div>

          {/* Stop 2: MCA */}
          <motion.div
            onMouseEnter={() => setHoveredStop(2)}
            onMouseLeave={() => setHoveredStop(null)}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: 0.85, ease: 'easeOut' }
            }
            style={{ left: 440, top: 120, width: 330 }}
            className={`absolute space-y-1.5 cursor-default transition-opacity duration-200 ${
              hoveredStop === 1 ? 'opacity-70' : 'opacity-100'
            }`}
          >
            <div className="font-mono text-xs text-accent">
              2026 – 2028 &middot; You are here
            </div>
            <h3
              className={`font-serif text-xl leading-snug tracking-tight transition-colors duration-200 ${
                hoveredStop === 2 ? 'text-accent' : 'text-foreground'
              }`}
            >
              Master of Computer Applications (MCA)
            </h3>
            <p
              className={`font-mono text-xs leading-relaxed transition-colors duration-200 ${
                hoveredStop === 2 ? 'text-foreground/85' : 'text-muted'
              }`}
            >
              Manipal Institute of Technology, Manipal
            </p>
          </motion.div>
        </div>
      </div>

      {/* Mobile Roadmap (< 768px) */}
      <div className="md:hidden relative pl-8 space-y-8">
        {/* Vertical dashed amber line */}
        <div
          aria-hidden="true"
          className="absolute left-[9px] top-2 bottom-2 border-l-2 border-dashed border-[#e0a44c]"
        />

        {/* Mobile Stop 1 */}
        <div className="relative space-y-1.5">
          <span
            aria-hidden="true"
            className="absolute -left-[32px] top-1 w-5 h-5 rounded-full bg-[#f2f0ea] border border-border"
          />
          <div className="font-mono text-xs text-accent">
            2022 – 2025 &middot; CGPA 8.9/10
          </div>
          <h3 className="font-serif text-lg text-foreground leading-snug">
            Bachelor of Science in Information Technology (B.Sc. IT)
          </h3>
          <p className="font-mono text-xs text-muted leading-relaxed">
            L S Raheja College, Mumbai University
          </p>
        </div>

        {/* Mobile Stop 2 */}
        <div className="relative space-y-1.5">
          <span
            aria-hidden="true"
            className="absolute -left-[32px] top-1 w-5 h-5 rounded-full bg-[#e0a44c] shadow-[0_0_12px_rgba(224,164,76,0.55)]"
          />
          <div className="font-mono text-xs text-accent">
            2026 – 2028 &middot; You are here
          </div>
          <h3 className="font-serif text-lg text-foreground leading-snug">
            Master of Computer Applications (MCA)
          </h3>
          <p className="font-mono text-xs text-muted leading-relaxed">
            Manipal Institute of Technology, Manipal
          </p>
        </div>
      </div>
    </section>
  );
}
