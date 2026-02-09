import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';
import { useSoundEnabled } from './useSoundEnabled';

export function useIntersectionSfx(
  targetRef: React.RefObject<HTMLElement | null>,
  audioSrc: string
) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { isSoundEnabled } = useSoundEnabled();
  const hasPlayedRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || !isSoundEnabled || !targetRef.current) return;

    audioRef.current = new Audio(audioSrc);
    audioRef.current.volume = 0.3;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayedRef.current) {
            audioRef.current?.play().catch(() => {
              // Silently fail if blocked
            });
            hasPlayedRef.current = true;
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(targetRef.current);

    return () => {
      observer.disconnect();
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [audioSrc, targetRef, prefersReducedMotion, isSoundEnabled]);
}
