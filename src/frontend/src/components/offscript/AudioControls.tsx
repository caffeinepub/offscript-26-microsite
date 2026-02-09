import { useState, useEffect } from 'react';
import { Volume2, VolumeX, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAudio } from '@/hooks/useAudio';

interface AudioControlsProps {
  audioSrc: string;
  autoTrigger?: boolean;
}

export function AudioControls({ audioSrc, autoTrigger }: AudioControlsProps) {
  const { isPlaying, isMuted, error, play, pause, toggleMute } = useAudio(audioSrc);
  const [userInteracted, setUserInteracted] = useState(false);

  useEffect(() => {
    if (autoTrigger && userInteracted && !isMuted) {
      play();
    }
  }, [autoTrigger, userInteracted, isMuted, play]);

  const handleTogglePlay = () => {
    setUserInteracted(true);
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const handleToggleMute = () => {
    setUserInteracted(true);
    toggleMute();
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2 bg-black/50 backdrop-blur-sm border border-accent/30 rounded-lg p-2">
        <Button
          onClick={handleTogglePlay}
          size="sm"
          variant="ghost"
          className="text-accent hover:text-accent/80 hover:bg-accent/10"
        >
          {isPlaying ? 'Pause' : 'Play'}
        </Button>
        <Button
          onClick={handleToggleMute}
          size="sm"
          variant="ghost"
          className="text-accent hover:text-accent/80 hover:bg-accent/10"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </Button>
      </div>
      {error && (
        <div className="flex items-start gap-2 bg-black/70 backdrop-blur-sm border border-accent/30 rounded-lg p-3 max-w-xs">
          <AlertCircle size={16} className="text-accent flex-shrink-0 mt-0.5" />
          <p className="text-xs text-accent/90 leading-tight">{error}</p>
        </div>
      )}
    </div>
  );
}
