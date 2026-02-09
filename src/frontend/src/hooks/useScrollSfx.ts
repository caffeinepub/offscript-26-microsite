import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';
import { useSoundEnabled } from './useSoundEnabled';

export function useScrollSfx(audioSrc: string, throttleMs: number = 500) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { isSoundEnabled } = useSoundEnabled();
  const lastPlayedRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || !isSoundEnabled) return;

    audioRef.current = new Audio(audioSrc);
    audioRef.current.volume = 0.2;

    const handleScroll = () => {
      const now = Date.now();
      if (now - lastPlayedRef.current > throttleMs) {
        audioRef.current?.play().catch(() => {
          // Silently fail if blocked
        });
        lastPlayedRef.current = now;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [audioSrc, throttleMs, prefersReducedMotion, isSoundEnabled]);
}
