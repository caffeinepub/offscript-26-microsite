import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Carousel } from '@/components/offscript/Carousel';

export function StayPage() {
  const [roomBuddyRevealed, setRoomBuddyRevealed] = useState(false);

  const images = [
    '/assets/generated/stay-1.dim_1600x900.png',
    '/assets/generated/stay-2.dim_1600x900.png',
    '/assets/generated/stay-3.dim_1600x900.png',
    '/assets/generated/stay-4.dim_1600x900.png',
  ];

  return (
    <div className="min-h-screen bg-background pt-20 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-display font-black text-accent mb-4 text-center">
            HQ: Sariska
          </h1>
          <p className="text-xl text-center text-muted-foreground mb-12">
            (Yes, the actual jungle.)
          </p>

          <Carousel images={images} />

          <div className="mt-12 bg-card/50 backdrop-blur-sm border border-accent/20 rounded-lg p-8">
            <ul className="space-y-4 text-lg">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Check-in:</strong> 26th Feb – Morning departure</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Check-out:</strong> 1st March – Return with stories</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Network:</strong> Weak</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Bonds:</strong> Strong</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Dress Code:</strong> Wild but Make It Brand Aligned</span>
              </li>
            </ul>
          </div>

          <div className="mt-12 text-center">
            <Button
              onClick={() => setRoomBuddyRevealed(!roomBuddyRevealed)}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-black font-bold"
            >
              {roomBuddyRevealed ? '🔄 Reset Room Buddy' : '🎲 Tap to Reveal Room Buddy'}
            </Button>
            {roomBuddyRevealed && (
              <div className="mt-6 p-6 bg-accent/10 border border-accent rounded-lg animate-fade-in">
                <p className="text-2xl font-bold text-accent">Your Room Buddy: TBD</p>
                <p className="text-sm text-muted-foreground mt-2">
                  (This will be revealed closer to the event!)
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
