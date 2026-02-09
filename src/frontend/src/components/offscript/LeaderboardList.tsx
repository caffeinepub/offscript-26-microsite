import { LeaderboardEntry } from '@/hooks/useQueries';
import { Progress } from '@/components/ui/progress';

interface LeaderboardListProps {
  entries: LeaderboardEntry[];
}

export function LeaderboardList({ entries }: LeaderboardListProps) {
  const sortedEntries = [...entries].sort((a, b) => b.points - a.points);
  const maxPoints = sortedEntries[0] ? sortedEntries[0].points : 100;

  return (
    <div className="space-y-4">
      {sortedEntries.length === 0 ? (
        <p className="text-center text-muted-foreground">No entries yet. The competition begins soon!</p>
      ) : (
        sortedEntries.map((entry, index) => (
          <div
            key={entry.id}
            className="bg-card/30 backdrop-blur-sm border border-accent/30 rounded-lg p-6 neon-border"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-accent">#{index + 1}</span>
                <span className="text-lg font-semibold text-foreground">
                  Entry {entry.id.slice(0, 8)}
                </span>
              </div>
              <span className="text-2xl font-bold text-accent">{entry.points} pts</span>
            </div>
            <Progress
              value={(entry.points / maxPoints) * 100}
              className="h-3 bg-background/50"
            />
          </div>
        ))
      )}
    </div>
  );
}
