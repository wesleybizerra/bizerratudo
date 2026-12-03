import React from 'react';

interface SectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

export const Section = ({ title, description, children, className = '', action }: SectionProps) => (
  <section className={`space-y-6 ${className}`} aria-labelledby={title.toLowerCase().replace(/\s+/g, '-')}>
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
      <div>
        <h2 className="text-2xl lg:text-3xl font-bold text-white">{title}</h2>
        {description && <p className="text-gray-400 mt-1">{description}</p>}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
    <div>{children}</div>
  </section>
);

export default Section;