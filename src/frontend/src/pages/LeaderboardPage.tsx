import { LeaderboardList } from '@/components/offscript/LeaderboardList';
import { AudioControls } from '@/components/offscript/AudioControls';
import { useLeaderboard } from '@/hooks/useQueries';
import { useState, useEffect, useRef } from 'react';

export function LeaderboardPage() {
  const { data: entries = [] } = useLeaderboard();
  const [shouldPlaySound, setShouldPlaySound] = useState(false);
  const prevOrderRef = useRef<string>('');

  useEffect(() => {
    const currentOrder = entries.map((e) => e.id).join(',');
    if (prevOrderRef.current && prevOrderRef.current !== currentOrder) {
      setShouldPlaySound(true);
      setTimeout(() => setShouldPlaySound(false), 100);
    }
    prevOrderRef.current = currentOrder;
  }, [entries]);

  return (
    <div className="min-h-screen bg-black pt-20 pb-16">
      <div className="absolute top-20 right-4 z-20">
        <AudioControls audioSrc="/assets/music-swell.mp3" autoTrigger={shouldPlaySound} />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-display font-black text-accent mb-4 text-center neon-text">
            The Jungle Rankings
          </h1>
          <p className="text-center text-muted-foreground mb-12 italic">
            Don't ask how points are calculated.
          </p>

          <LeaderboardList entries={entries} />
        </div>
      </div>
    </div>
  );
}
