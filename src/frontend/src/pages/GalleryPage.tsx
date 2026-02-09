import { Button } from '@/components/ui/button';
import { GalleryGrid } from '@/components/offscript/GalleryGrid';
import { TigerJump } from '@/components/offscript/TigerJump';
import { TigerEasterEgg } from '@/components/offscript/TigerEasterEgg';
import { useGalleryItems } from '@/hooks/useQueries';
import { useState, useEffect, useRef } from 'react';

export function GalleryPage() {
  const { data: items = [], isLoading } = useGalleryItems();
  const [showTigerJump, setShowTigerJump] = useState(false);
  const prevCountRef = useRef(items.length);

  useEffect(() => {
    if (items.length > prevCountRef.current) {
      setShowTigerJump(true);
      setTimeout(() => setShowTigerJump(false), 2000);
    }
    prevCountRef.current = items.length;
  }, [items.length]);

  const memeOfTheDay = items.find((item) => item.imageUrl.includes('meme'));

  return (
    <div className="min-h-screen bg-background pt-20 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-display font-black text-accent mb-4 text-center">
            Evidence. Or It Didn't Happen.
          </h1>

          <div className="flex justify-center mb-12">
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-black font-bold"
            >
              <a
                href="https://drive.google.com/drive/folders/YOUR_FOLDER_ID"
                target="_blank"
                rel="noopener noreferrer"
              >
                📤 Upload Your Photos
              </a>
            </Button>
          </div>

          {memeOfTheDay && (
            <div className="mb-12 bg-card/50 backdrop-blur-sm border border-accent/20 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-accent mb-4 text-center">🎭 Meme of the Day</h2>
              <div className="flex justify-center">
                <img
                  src={memeOfTheDay.imageUrl}
                  alt="Meme of the day"
                  className="max-w-full h-auto rounded-lg"
                />
              </div>
            </div>
          )}

          {isLoading ? (
            <div className="text-center text-muted-foreground">Loading gallery...</div>
          ) : items.length === 0 ? (
            <div className="text-center text-muted-foreground">
              <p className="text-xl mb-4">No photos yet. Be the first to upload!</p>
            </div>
          ) : (
            <GalleryGrid items={items} />
          )}

          <div className="mt-12 flex justify-center">
            <TigerEasterEgg />
          </div>

          {showTigerJump && <TigerJump />}
        </div>
      </div>
    </div>
  );
}
