import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AudioControls } from '@/components/offscript/AudioControls';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface IntroPageProps {
  onEnter: () => void;
}

export function IntroPage({ onEnter }: IntroPageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      <div className="absolute top-4 right-4 z-20">
        <AudioControls audioSrc="/assets/jungle-ambience.mp3" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center gap-8 px-4">
        <div
          className={`transition-all duration-1000 ${
            isLoaded && !prefersReducedMotion
              ? 'opacity-100 scale-100'
              : prefersReducedMotion
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-90'
          }`}
        >
          <img
            src="/assets/generated/offscript-s-logo.dim_1024x1024.png"
            alt="OffScript S Logo"
            className={`w-48 h-48 md:w-64 md:h-64 object-contain ${
              !prefersReducedMotion ? 'animate-glow-pulse' : ''
            }`}
          />
        </div>

        <div
          className={`text-center transition-all duration-1000 delay-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold text-accent mb-4">
            OFFSCRIPT'26
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            Are You Ready?
          </p>
        </div>

        <div
          className={`transition-all duration-1000 delay-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Button
            onClick={onEnter}
            size="lg"
            className="text-lg px-8 py-6 font-bold bg-accent hover:bg-accent/90 text-black"
          >
            🐾 Enter The Wild
          </Button>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-radial from-accent/10 via-transparent to-transparent opacity-50" />
    </div>
  );
}
