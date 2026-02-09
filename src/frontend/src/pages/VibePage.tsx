import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useScrollSfx } from '@/hooks/useScrollSfx';
import { useIntersectionSfx } from '@/hooks/useIntersectionSfx';

export function VibePage() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [scrollY, setScrollY] = useState(0);
  const nextSectionRef = useRef<HTMLDivElement>(null);

  useScrollSfx('/assets/footsteps.mp3', 500);
  useIntersectionSfx(nextSectionRef, '/assets/tiger-roar.mp3');

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prefersReducedMotion]);

  return (
    <div className="relative min-h-screen bg-background pt-20">
      {!prefersReducedMotion && (
        <div
          className="fixed inset-0 pointer-events-none z-0 opacity-30"
          style={{
            backgroundImage: 'url(/assets/generated/leaves-particles.dim_1024x1024.png)',
            backgroundSize: '200px',
            transform: `translateY(${scrollY * 0.3}px)`,
            willChange: 'transform',
          }}
        />
      )}

      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-display font-black text-accent mb-12 text-center">
            Why Sariska? Why Now? Why Us?
          </h1>

          <div className="space-y-8 text-lg md:text-xl text-foreground/90 leading-relaxed">
            <p className="text-center">
              Because boardrooms are predictable.
            </p>
            <p className="text-center">
              Because creativity needs dust on its shoes.
            </p>
            <p className="text-center">
              Because strategy hits different when there's a peacock judging you.
            </p>

            <div className="h-16" />

            <div className="bg-card/50 backdrop-blur-sm border border-accent/20 rounded-lg p-8 space-y-6">
              <p className="text-center text-2xl font-bold text-accent">
                OffScript'26 is not an offsite.
              </p>
              <p className="text-center text-xl">
                It's a reset.
              </p>
              <p className="text-center text-xl">
                A recharge.
              </p>
              <p className="text-center text-xl">
                A reminder that <span className="text-accent font-bold">Happy People Work Harder</span>… especially after a jungle safari and questionable dance moves.
              </p>
            </div>
          </div>

          <div ref={nextSectionRef} className="h-32" />
        </div>
      </div>
    </div>
  );
}
