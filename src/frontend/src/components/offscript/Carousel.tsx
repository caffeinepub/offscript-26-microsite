import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CarouselProps {
  images: string[];
}

export function Carousel({ images }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full">
      <div className="relative aspect-video overflow-hidden rounded-lg">
        <img
          src={images[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
          className="w-full h-full object-cover"
        />
      </div>

      <Button
        onClick={goToPrevious}
        size="icon"
        variant="outline"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 border-accent text-accent hover:bg-accent hover:text-black"
      >
        <ChevronLeft size={24} />
      </Button>

      <Button
        onClick={goToNext}
        size="icon"
        variant="outline"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 border-accent text-accent hover:bg-accent hover:text-black"
      >
        <ChevronRight size={24} />
      </Button>

      <div className="flex justify-center gap-2 mt-4">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? 'bg-accent w-8' : 'bg-accent/30'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
