import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FleetPreview from './components/FleetPreview';
import BookingModal from './components/BookingModal';

export default function App() {
  const [introRun, setIntroRun] = useState(0);
  const [showPreloader, setShowPreloader] = useState(true);
  const [isRevealed, setIsRevealed] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(null);

  // Lock page scroll while preloader is active
  useEffect(() => {
    if (showPreloader) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showPreloader]);

  const handleSlideStart = useCallback(() => {
    setIsRevealed(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIsRevealed(false);
    setShowPreloader(true);
    setIntroRun((prev) => prev + 1);
  }, []);

  const handleSearchEVs = useCallback((query) => {
    setSearchQuery(query);
    setModalOpen(true);
  }, []);

  const handleReserveVehicle = useCallback((ev) => {
    setSearchQuery({
      location: ev.station,
      vehicleClass: ev.type,
      date: new Date().toISOString().slice(0, 10),
    });
    setModalOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07090d] text-[#f4f7f5]">
        {/* Fullscreen 0% -> 100% Preloader Curtain */}
        {showPreloader && (
          <Preloader
            key={introRun}
            onSlideStart={handleSlideStart}
            onComplete={handlePreloaderComplete}
          />
        )}

        {/* Real Application — mounted underneath for seamless slide-up reveal */}
        <Navbar
          isRevealed={isRevealed}
          onReplayIntro={handleReplayIntro}
          onBookNow={() => {
            setSearchQuery(null);
            setModalOpen(true);
          }}
        />

        <main>
          <Hero isRevealed={isRevealed} onSearchEVs={handleSearchEVs} />
          <FleetPreview onReserveVehicle={handleReserveVehicle} />
        </main>

        <footer className="border-t border-white/[0.06] bg-[#06080b] px-4 py-8 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} VoltRide Electric Mobility. All rights reserved.</p>
            <p className="font-mono uppercase tracking-[0.15em]">Zero Emissions • Real-Time Fleet</p>
          </div>
        </footer>

        <BookingModal
          isOpen={modalOpen}
          query={searchQuery}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
