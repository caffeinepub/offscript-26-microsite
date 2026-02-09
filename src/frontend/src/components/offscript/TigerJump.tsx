import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function TigerJump() {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="fixed bottom-4 right-4 z-50 animate-fade-in">
        <img
          src="/assets/generated/tiger-mark.dim_512x512.png"
          alt="Tiger"
          className="w-24 h-24 object-contain"
        />
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-tiger-jump">
      <img
        src="/assets/generated/tiger-mark.dim_512x512.png"
        alt="Tiger"
        className="w-24 h-24 object-contain"
      />
    </div>
  );
}
