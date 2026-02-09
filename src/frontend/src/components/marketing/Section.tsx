import { ReactNode, useRef } from 'react';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  reveal?: boolean;
}

export function Section({ id, children, className = '', containerClassName = '', reveal = true }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isVisible = useRevealOnScroll(ref);

  return (
    <section
      id={id}
      ref={ref}
      className={`py-16 lg:py-24 ${className}`}
    >
      <div
        className={`container mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName} ${
          reveal ? `transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}` : ''
        }`}
      >
        {children}
      </div>
    </section>
  );
}
