
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GAME_OFFERS } from '../constants';
import type { Offer, Bubble } from '../types';
import useSound from '../hooks/useSound';

// Base64 encoded pop sound for self-containment
const popSoundUrl = "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjI5LjEwMAAAAAAAAAAAAAAA//tAnxAAAAAAAAAAAAAAAAAAAAAAAABsAmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZm'//tAnwMAAAPUN4AAAAADD8AAB8AAAAABeAAAA2AAIAAwGAAACAAABAIAAEBAIAAGBAAABQAJgJmJmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZm-";

const GAME_DURATION = 15;

interface GameModalProps {
  onClose: () => void;
}

const GameModal: React.FC<GameModalProps> = ({ onClose }) => {
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'over'>('ready');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [resultOffer, setResultOffer] = useState<Offer | null>(null);
  const playPopSound = useSound(popSoundUrl);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  const startGame = () => {
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setBubbles([]);
    setResultOffer(null);
    setGameState('playing');
  };

  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameState('over');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState]);

  useEffect(() => {
    if (gameState !== 'playing') return;

     const bubbleGenerator = setInterval(() => {
        if (!gameAreaRef.current) return;
        const gameAreaWidth = gameAreaRef.current.offsetWidth;
        
        const newBubble: Bubble = {
            id: Date.now() + Math.random(),
            size: Math.random() * 40 + 30, // 30px to 70px
            x: Math.random() * (gameAreaWidth - 80), // Prevent overflow
            y: 100,
            speed: Math.random() * 2 + 1,
        };
        setBubbles(prev => [...prev, newBubble].slice(-20)); // Keep max 20 bubbles
    }, 500);

    return () => clearInterval(bubbleGenerator);
  }, [gameState]);

  useEffect(() => {
    if (gameState === 'over') {
      const randomOffer = GAME_OFFERS[Math.floor(Math.random() * GAME_OFFERS.length)];
      setResultOffer(randomOffer);
    }
  }, [gameState]);

  const handleBubblePop = (id: number) => {
    playPopSound();
    setScore((prev) => prev + 1);
    setBubbles((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in">
        <div ref={gameAreaRef} className="relative w-full max-w-md h-[80vh] max-h-[600px] bg-gray-900 border-4 border-yellow-400 rounded-2xl overflow-hidden shadow-2xl shadow-yellow-400/20">
            {gameState === 'ready' && <ReadyScreen onStart={startGame} />}
            {gameState === 'playing' && (
                <>
                    <GameUI score={score} timeLeft={timeLeft} />
                    {bubbles.map((bubble) => (
                        <div
                            key={bubble.id}
                            onClick={() => handleBubblePop(bubble.id)}
                            className="absolute bg-yellow-400 rounded-full cursor-pointer animate-float"
                            style={{
                                width: `${bubble.size}px`,
                                height: `${bubble.size}px`,
                                left: `${bubble.x}px`,
                                bottom: `-${bubble.size}px`,
                                animationDuration: `${8 / bubble.speed}s`,
                                boxShadow: '0 0 15px rgba(250, 204, 21, 0.7)',
                                transform: 'translateY(0)',
                            }}
                        />
                    ))}
                </>
            )}
            {gameState === 'over' && resultOffer && <OverScreen score={score} offer={resultOffer} onRestart={startGame} onClose={onClose} />}
        </div>
        <style>{`
            @keyframes float {
                0% { transform: translateY(0); opacity: 1; }
                99% { opacity: 1; }
                100% { transform: translateY(-85vh); opacity: 0; }
            }
            .animate-float { animation: float linear infinite; }
            @keyframes fade-in {
                from { opacity: 0; transform: scale(0.95); }
                to { opacity: 1; transform: scale(1); }
            }
            .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        `}</style>
    </div>
  );
};

const ReadyScreen: React.FC<{ onStart: () => void }> = ({ onStart }) => (
    <div className="w-full h-full flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-5xl font-black text-yellow-400 mb-2">Pop-a-Bubble!</h2>
        <p className="text-gray-300 mb-8">Pop as many bubbles as you can in 15 seconds to win a prize!</p>
        <button 
            onClick={onStart} 
            className="bg-yellow-400 text-black font-bold text-xl px-12 py-4 rounded-full transform hover:scale-105 transition-transform duration-300 shadow-lg shadow-yellow-400/50"
        >
            Start
        </button>
    </div>
);

const GameUI: React.FC<{ score: number, timeLeft: number }> = ({ score, timeLeft }) => (
    <div className="absolute top-0 left-0 right-0 p-4 flex justify-between text-yellow-400 font-bold z-10 bg-gradient-to-b from-black/50 to-transparent">
        <div className="text-xl">Score: <span className="font-black text-2xl">{score}</span></div>
        <div className="text-xl">Time: <span className="font-black text-2xl">{timeLeft}</span></div>
    </div>
);

const OverScreen: React.FC<{ score: number, offer: Offer, onRestart: () => void, onClose: () => void }> = ({ score, offer, onRestart, onClose }) => (
     <div className="w-full h-full flex flex-col items-center justify-center text-center p-4 bg-gray-900/80 animate-fade-in">
        <div className="text-2xl text-white">Time's Up!</div>
        <div className="text-lg text-gray-400 mb-4">You popped {score} bubbles!</div>
        <div className="bg-yellow-400 text-black p-6 rounded-lg w-full max-w-xs mb-6 shadow-2xl">
            <h3 className="text-xl font-bold mb-1">🎉 You Unlocked:</h3>
            <p className="text-lg font-semibold">{offer.title}</p>
            <div className="mt-4 border-2 border-dashed border-black/50 bg-yellow-300 p-2 rounded">
                <p className="text-sm">Use code:</p>
                <p className="text-2xl font-black tracking-widest">{offer.code}</p>
            </div>
        </div>
        <div className="flex gap-4">
             <button onClick={onRestart} className="bg-gray-700 text-white font-semibold px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors">
                Play Again
            </button>
            <button onClick={onClose} className="bg-yellow-400 text-black font-bold px-6 py-2 rounded-lg hover:bg-yellow-300 transition-colors">
                Close
            </button>
        </div>
    </div>
);


export default GameModal;
