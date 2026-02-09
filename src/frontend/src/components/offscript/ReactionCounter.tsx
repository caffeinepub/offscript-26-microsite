import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useReactDay1, useReactDay2, ReactionType } from '@/hooks/useQueries';

interface ReactionCounterProps {
  day: 1 | 2;
}

export function ReactionCounter({ day }: ReactionCounterProps) {
  const [lastReactionTime, setLastReactionTime] = useState(0);
  const reactDay1Mutation = useReactDay1();
  const reactDay2Mutation = useReactDay2();

  const handleReaction = async (reaction: ReactionType) => {
    const now = Date.now();
    if (now - lastReactionTime < 2000) return;

    setLastReactionTime(now);
    if (day === 1) {
      await reactDay1Mutation.mutateAsync(reaction);
    } else {
      await reactDay2Mutation.mutateAsync(reaction);
    }
  };

  return (
    <div className="flex items-center gap-3 pt-4 border-t border-accent/20">
      <span className="text-sm text-muted-foreground">React:</span>
      <Button
        onClick={() => handleReaction('fire')}
        variant="ghost"
        size="sm"
        className="text-2xl hover:scale-110 transition-transform"
        disabled={reactDay1Mutation.isPending || reactDay2Mutation.isPending}
      >
        🔥
      </Button>
      <Button
        onClick={() => handleReaction('tiger')}
        variant="ghost"
        size="sm"
        className="text-2xl hover:scale-110 transition-transform"
        disabled={reactDay1Mutation.isPending || reactDay2Mutation.isPending}
      >
        🐯
      </Button>
      <Button
        onClick={() => handleReaction('sleep')}
        variant="ghost"
        size="sm"
        className="text-2xl hover:scale-110 transition-transform"
        disabled={reactDay1Mutation.isPending || reactDay2Mutation.isPending}
      >
        💤
      </Button>
    </div>
  );
}
