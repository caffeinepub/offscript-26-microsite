import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useConfessions, useSubmitConfession } from '@/hooks/useQueries';

export function ConfessionWall() {
  const [message, setMessage] = useState('');
  const { data: confessions = [], isLoading } = useConfessions();
  const submitMutation = useSubmitConfession();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || message.length > 500) return;

    const id = `confession-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    await submitMutation.mutateAsync({ id, message: message.trim() });
    setMessage('');
  };

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-accent/20 rounded-lg p-6 md:p-8">
      <h2 className="text-2xl md:text-3xl font-bold text-accent mb-6 text-center">
        🤫 Confession Wall
      </h2>
      <p className="text-center text-muted-foreground mb-6">
        Anonymous confessions. No judgment. Just honesty.
      </p>

      <form onSubmit={handleSubmit} className="mb-8">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your confession anonymously... (max 500 characters)"
          maxLength={500}
          className="mb-3 min-h-[100px] bg-background border-accent/30 focus:border-accent"
        />
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">
            {message.length}/500
          </span>
          <Button
            type="submit"
            disabled={!message.trim() || submitMutation.isPending}
            className="bg-accent hover:bg-accent/90 text-black font-bold"
          >
            {submitMutation.isPending ? 'Submitting...' : 'Submit Confession'}
          </Button>
        </div>
      </form>

      <div className="space-y-4">
        <h3 className="font-semibold text-accent">Recent Confessions:</h3>
        {isLoading ? (
          <p className="text-muted-foreground text-center">Loading confessions...</p>
        ) : confessions.length === 0 ? (
          <p className="text-muted-foreground text-center">No confessions yet. Be the first!</p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {confessions.map((confession) => (
              <div
                key={confession.id}
                className="bg-background/50 border border-accent/10 rounded p-4"
              >
                <p className="text-foreground/90">{confession.message}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {new Date(Number(confession.timestamp) * 1000).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
