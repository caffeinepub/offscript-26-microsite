import { useState, useRef, useCallback, useEffect } from 'react';
import { useSoundEnabled } from './useSoundEnabled';

export function useAudio(src: string) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { enableSound } = useSoundEnabled();

  const initAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(src);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
      audioRef.current.muted = isMuted;

      audioRef.current.addEventListener('error', () => {
        setError('Audio file could not be loaded');
        setIsPlaying(false);
      });
    }
  }, [src, isMuted]);

  const play = useCallback(async () => {
    initAudio();
    if (!audioRef.current) return;

    setError(null);

    // Auto-unmute on play if currently muted
    if (audioRef.current.muted) {
      audioRef.current.muted = false;
      setIsMuted(false);
    }

    try {
      await audioRef.current.play();
      setIsPlaying(true);
      enableSound();
    } catch (err) {
      setIsPlaying(false);
      if (err instanceof Error && err.name === 'NotAllowedError') {
        setError('Sound is blocked by your browser. Tap again or check your browser settings.');
      } else {
        setError('Unable to play audio. Please try again.');
      }
    }
  }, [initAudio, enableSound]);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    initAudio();
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(audioRef.current.muted);
      
      // If unmuting while playing, mark sound as enabled
      if (!audioRef.current.muted && isPlaying) {
        enableSound();
      }
    }
  }, [initAudio, isPlaying, enableSound]);

  // Cleanup on unmount or route change
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      setIsPlaying(false);
    };
  }, []);

  return { isPlaying, isMuted, error, play, pause, toggleMute };
}
