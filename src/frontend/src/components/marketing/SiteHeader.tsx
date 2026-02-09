import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Route = 'landing' | 'vibe' | 'stay' | 'itinerary' | 'pack' | 'gallery' | 'leaderboard';

interface SiteHeaderProps {
  currentRoute: Route;
  onNavigate: (route: Route) => void;
}

export function SiteHeader({ currentRoute, onNavigate }: SiteHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { label: string; route: Route }[] = [
    { label: 'Home', route: 'landing' },
    { label: 'The Vibe', route: 'vibe' },
    { label: 'The Stay', route: 'stay' },
    { label: 'Itinerary', route: 'itinerary' },
    { label: 'Pack List', route: 'pack' },
    { label: 'Gallery', route: 'gallery' },
    { label: 'Leaderboard', route: 'leaderboard' },
  ];

  const handleNavigate = (route: Route) => {
    onNavigate(route);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-accent/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <button
            onClick={() => handleNavigate('landing')}
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-lg transition-opacity hover:opacity-80"
          >
            <img
              src="/assets/generated/logo-offscript-s.dim_512x512.png"
              alt="OffScript Logo"
              className="h-10 w-10 lg:h-12 lg:w-12 object-contain"
            />
            <span className="font-display text-xl lg:text-2xl font-bold text-accent">
              OFFSCRIPT'26
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.route}
                onClick={() => handleNavigate(item.route)}
                className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-md px-2 py-1 ${
                  currentRoute === item.route
                    ? 'text-accent'
                    : 'text-muted-foreground hover:text-accent'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-md"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-accent/20">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.route}
                  onClick={() => handleNavigate(item.route)}
                  className={`text-left text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-md px-2 py-2 ${
                    currentRoute === item.route
                      ? 'text-accent'
                      : 'text-muted-foreground hover:text-accent'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
