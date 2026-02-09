import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function ConfettiBurst() {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-6xl animate-fade-in">🎉</div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="absolute animate-confetti"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-10%',
            animationDelay: `${Math.random() * 0.5}s`,
            animationDuration: `${2 + Math.random()}s`,
          }}
        >
          {['🎉', '🎊', '⭐', '✨'][Math.floor(Math.random() * 4)]}
        </div>
      ))}
    </div>
  );
}
