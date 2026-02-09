import { useState } from 'react';

export function TigerEasterEgg() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="text-center">
      <button
        onClick={() => setRevealed(!revealed)}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-lg transition-transform hover:scale-105"
        aria-label="Tiger easter egg"
      >
        <img
          src="/assets/generated/tiger-mark.dim_512x512.png"
          alt="Tiger"
          className="w-32 h-32 object-contain mx-auto"
        />
      </button>
      {revealed && (
        <div className="mt-4 p-4 bg-accent/10 border border-accent rounded-lg animate-fade-in">
          <p className="text-lg font-bold text-accent">
            🐯 You found the secret tiger! 🐯
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Legend says those who find the tiger will have the best time at OffScript'26!
          </p>
        </div>
      )}
    </div>
  );
}
