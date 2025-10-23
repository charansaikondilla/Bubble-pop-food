
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Menu from './components/Menu';
import StickyFooter from './components/StickyFooter';
import GameModal from './components/GameModal';
import { FomoIcon } from './components/Icons';

const App: React.FC = () => {
  const [isGameVisible, setIsGameVisible] = useState(false);
  const [showFomo, setShowFomo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFomo(true);
      const hideTimer = setTimeout(() => {
        setShowFomo(false);
      }, 5000);
      return () => clearTimeout(hideTimer);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handlePlayClick = () => {
    setIsGameVisible(true);
  };

  const handleGameClose = () => {
    setIsGameVisible(false);
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans overflow-x-hidden relative pb-24">
      <div className="max-w-md mx-auto">
        <Header />
        <Menu />
      </div>
      <StickyFooter onPlayClick={handlePlayClick} />
      {isGameVisible && <GameModal onClose={handleGameClose} />}

      {/* FOMO Notification Popup */}
      <div className={`fixed bottom-24 left-1/2 -translate-x-1/2 transition-all duration-500 ${showFomo ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} `}>
          <div className="flex items-center gap-2 bg-gray-800/80 backdrop-blur-sm text-white text-xs px-3 py-2 rounded-full shadow-lg border border-yellow-400/30">
              <FomoIcon className="w-4 h-4 text-yellow-400 animate-pulse" />
              <span><strong>32 people</strong> ordered Bubble Taro today</span>
          </div>
      </div>
    </div>
  );
};

export default App;
