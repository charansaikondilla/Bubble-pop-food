
import React from 'react';
import { CartIcon, ZomatoIcon, SwiggyIcon, GameIcon } from './Icons';

interface StickyFooterProps {
  onPlayClick: () => void;
}

const StickyFooter: React.FC<StickyFooterProps> = ({ onPlayClick }) => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-lg p-3 border-t border-yellow-400/20 z-20">
      <div className="max-w-md mx-auto flex items-center justify-between gap-2">
        <a href="#" className="flex-1 text-center bg-gray-800 text-yellow-400 font-semibold py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 text-sm hover:bg-gray-700 transition-colors">
          <ZomatoIcon className="w-5 h-5" /> Zomato
        </a>
        <a href="#" className="flex-1 text-center bg-gray-800 text-yellow-400 font-semibold py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 text-sm hover:bg-gray-700 transition-colors">
          <SwiggyIcon className="w-5 h-5" /> Swiggy
        </a>
        <button
          onClick={onPlayClick}
          className="flex-1 text-center bg-yellow-400 text-black font-bold py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 text-sm hover:bg-yellow-300 transition-colors animate-pulse"
        >
          <GameIcon className="w-5 h-5" /> Play to Win
        </button>
      </div>
    </footer>
  );
};

export default StickyFooter;
