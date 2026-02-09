import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AudioControls } from '@/components/offscript/AudioControls';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useCountdown } from '@/hooks/useCountdown';

interface LandingPageProps {
  onNavigate: (route: 'vibe' | 'pack' | 'itinerary' | 'leaderboard') => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const countdown = useCountdown(new Date('2026-02-26T00:00:00'));

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/generated/hero-bg-offscript.dim_2400x1350.png)' }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="absolute top-20 right-4 z-20">
        <AudioControls audioSrc="/assets/jungle-ambience.mp3" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="flex flex-col items-center text-center gap-8">
          <div
            className={`transition-all duration-1000 ${
              isLoaded && !prefersReducedMotion
                ? 'opacity-100 translate-x-0'
                : prefersReducedMotion
                ? 'opacity-100'
                : 'opacity-0 -translate-x-12'
            }`}
          >
            <img
              src="/assets/generated/offscript-s-logo.dim_1024x1024.png"
              alt="OffScript Logo"
              className="w-24 h-24 md:w-32 md:h-32 object-contain mb-8 mx-auto"
            />
          </div>

          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-accent mb-4 tracking-tight">
              OFFSCRIPT'26
            </h1>
            <p className="text-2xl md:text-3xl text-white font-semibold mb-2">
              Sariska. 26.02.2026 – 01.03.2026
            </p>
            <p className="text-xl md:text-2xl text-accent/90 font-medium mb-8">
              When the Script Ends, the Story Begins.
            </p>
          </div>

          <div className="max-w-2xl">
            <p className="text-lg md:text-xl text-white/90 mb-2">
              Four days. One jungle. Zero filters.
            </p>
            <p className="text-lg md:text-xl text-white/90 mb-2">
              We are not going offsite.
            </p>
            <p className="text-lg md:text-xl text-accent font-bold">
              We are going Off Script.
            </p>
          </div>

          {countdown && (
            <div className="bg-black/50 backdrop-blur-sm border border-accent/30 rounded-lg p-6 mb-8">
              <p className="text-sm text-accent/80 mb-2 uppercase tracking-wider">Countdown to Adventure</p>
              <div className="flex gap-4 justify-center">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-accent">{countdown.days}</div>
                  <div className="text-xs text-white/70 uppercase">Days</div>
                </div>
                <div className="text-3xl text-accent">:</div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-accent">{countdown.hours}</div>
                  <div className="text-xs text-white/70 uppercase">Hours</div>
                </div>
                <div className="text-3xl text-accent">:</div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-accent">{countdown.minutes}</div>
                  <div className="text-xs text-white/70 uppercase">Minutes</div>
                </div>
                <div className="text-3xl text-accent">:</div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-accent">{countdown.seconds}</div>
                  <div className="text-xs text-white/70 uppercase">Seconds</div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-4xl">
            <Button
              onClick={() => onNavigate('vibe')}
              size="lg"
              className="text-base font-bold bg-accent hover:bg-accent/90 text-black h-14"
            >
              🐾 Enter The Wild
            </Button>
            <Button
              onClick={() => onNavigate('pack')}
              size="lg"
              variant="outline"
              className="text-base font-bold border-accent text-accent hover:bg-accent hover:text-black h-14"
            >
              🎒 What To Pack
            </Button>
            <Button
              onClick={() => onNavigate('itinerary')}
              size="lg"
              variant="outline"
              className="text-base font-bold border-accent text-accent hover:bg-accent hover:text-black h-14"
            >
              🗺 View The Master Plan
            </Button>
            <Button
              onClick={() => onNavigate('leaderboard')}
              size="lg"
              variant="outline"
              className="text-base font-bold border-accent text-accent hover:bg-accent hover:text-black h-14"
            >
              🏆 Leaderboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
