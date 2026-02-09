import { GalleryItem } from '@/hooks/useQueries';

interface GalleryGridProps {
  items: GalleryItem[];
}

export function GalleryGrid({ items }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="relative aspect-square overflow-hidden rounded-lg bg-card/50 border border-accent/20"
        >
          <img
            src={item.imageUrl}
            alt={`Gallery item ${item.id}`}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}
