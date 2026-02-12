'use client';

import { useState } from 'react';

export default function Home() {
  const [result, setResult] = useState<'heads' | 'tails' | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);

  const flip = () => {
    setIsFlipping(true);
    setResult(null);
    
    setTimeout(() => {
      setResult(Math.random() > 0.5 ? 'heads' : 'tails');
      setIsFlipping(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 flex flex-col items-center justify-center p-4">
      <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-2">
        🎰 FLIP ARENA
      </h1>
      <p className="text-gray-400 mb-12">PvP Betting on Solana</p>
      
      {/* Coin */}
      <div 
        className={`w-32 h-32 rounded-full flex items-center justify-center text-6xl mb-8 transition-all duration-300 ${
          isFlipping 
            ? 'animate-spin bg-gradient-to-r from-yellow-400 to-yellow-600' 
            : result === 'heads'
              ? 'bg-gradient-to-r from-yellow-400 to-yellow-600'
              : result === 'tails'
                ? 'bg-gradient-to-r from-gray-400 to-gray-600'
                : 'bg-gradient-to-r from-yellow-400 to-yellow-600'
        }`}
      >
        {isFlipping ? '🪙' : result === 'heads' ? '👑' : result === 'tails' ? '🦅' : '🪙'}
      </div>

      {/* Result */}
      {result && !isFlipping && (
        <div className="text-3xl font-bold text-white mb-8 animate-bounce">
          {result.toUpperCase()}!
        </div>
      )}

      {/* Flip Button */}
      <button
        onClick={flip}
        disabled={isFlipping}
        className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-500 disabled:to-gray-600 text-white font-bold text-xl rounded-xl shadow-lg transform hover:scale-105 transition-all"
      >
        {isFlipping ? 'Flipping...' : 'FLIP (0.1 SOL)'}
      </button>

      {/* Coming Soon */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {['Flip Royale', 'RPS Duel', 'Crash', 'Chicken'].map((game) => (
          <div 
            key={game}
            className="px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-500 text-sm"
          >
            {game} 🔒
          </div>
        ))}
      </div>

      {/* Connect Wallet Placeholder */}
      <button className="mt-8 px-6 py-3 border-2 border-purple-500 text-purple-400 hover:bg-purple-500/20 rounded-xl font-semibold transition-all">
        Connect Wallet
      </button>
    </div>
  );
}
