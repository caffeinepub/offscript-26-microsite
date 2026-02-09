import { useState, useEffect } from 'react';
import { IntroPage } from './pages/IntroPage';
import { LandingPage } from './pages/LandingPage';
import { VibePage } from './pages/VibePage';
import { StayPage } from './pages/StayPage';
import { ItineraryPage } from './pages/ItineraryPage';
import { PackPage } from './pages/PackPage';
import { GalleryPage } from './pages/GalleryPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { SiteHeader } from './components/marketing/SiteHeader';
import { SiteFooter } from './components/marketing/SiteFooter';

type Route = 'intro' | 'landing' | 'vibe' | 'stay' | 'itinerary' | 'pack' | 'gallery' | 'leaderboard';

function App() {
  const [currentRoute, setCurrentRoute] = useState<Route>('intro');

  useEffect(() => {
    const path = window.location.pathname.slice(1) || 'intro';
    if (['intro', 'landing', 'vibe', 'stay', 'itinerary', 'pack', 'gallery', 'leaderboard'].includes(path)) {
      setCurrentRoute(path as Route);
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.slice(1) || 'intro';
      if (['intro', 'landing', 'vibe', 'stay', 'itinerary', 'pack', 'gallery', 'leaderboard'].includes(path)) {
        setCurrentRoute(path as Route);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (route: Route) => {
    setCurrentRoute(route);
    window.history.pushState({}, '', `/${route}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentRoute === 'intro') {
    return <IntroPage onEnter={() => navigate('landing')} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader currentRoute={currentRoute} onNavigate={navigate} />
      <main>
        {currentRoute === 'landing' && <LandingPage onNavigate={navigate} />}
        {currentRoute === 'vibe' && <VibePage />}
        {currentRoute === 'stay' && <StayPage />}
        {currentRoute === 'itinerary' && <ItineraryPage />}
        {currentRoute === 'pack' && <PackPage />}
        {currentRoute === 'gallery' && <GalleryPage />}
        {currentRoute === 'leaderboard' && <LeaderboardPage />}
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
