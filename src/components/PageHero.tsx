import React from 'react';
import SectionWrapper from '@/components/SectionWrapper';

interface PageHeroProps {
  /** Small capitalised line above the title, e.g. "1:1 Coaching". */
  eyebrow?: string;
  title: React.ReactNode;
  /** Italic terracotta line under the title. */
  subtitle?: React.ReactNode;
  /** Buttons or other content under the subtitle. */
  children?: React.ReactNode;
}

// The opening block of every page: a soft cream card over the watercolor
// background, deep green serif title and terracotta subtitle. Using it on every
// page keeps the site feeling like one place.
const PageHero: React.FC<PageHeroProps> = ({ eyebrow, title, subtitle, children }) => (
  <SectionWrapper className="!pb-4 md:!pb-6">
    <div className="relative organic-card overflow-hidden bg-[#FBF7F0]/80 watercolor-blur soft-warm-shadow px-6 py-14 md:px-12 md:py-20 text-center">
      <div className="max-w-3xl mx-auto">
        {eyebrow && (
          <p className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-4">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-primary animate-fade-in">
          {title}
        </h1>
        {subtitle && (
          <p className="font-serif italic text-xl md:text-2xl mt-6 leading-snug text-accent">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">{children}</div>}
      </div>
    </div>
  </SectionWrapper>
);

export default PageHero;
