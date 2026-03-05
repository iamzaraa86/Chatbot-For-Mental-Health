import React, { useState } from 'react';
import { Gamepad2, X, Brain, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BubblePop } from './games/BubblePop';
import { MemoryGame } from './games/MemoryGame';

interface GameCenterProps {
  onClose: () => void;
}

export const GameCenter: React.FC<GameCenterProps> = ({ onClose }) => {
  const [activeGame, setActiveGame] = useState<'bubble' | 'memory' | null>(null);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden"
    >
      <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
            <Gamepad2 className="w-6 h-6 text-indigo-500" />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">Distraction Zone</h2>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Mindful Games</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <div className="p-6">
        {!activeGame ? (
          <div className="grid grid-cols-1 gap-4">
            <button 
              onClick={() => setActiveGame('bubble')}
              className="flex items-center gap-4 p-4 rounded-2xl border border-gray-100 hover:border-rose-200 hover:bg-rose-50/30 transition-all text-left group"
            >
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-rose-500" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Bubble Pop</h3>
                <p className="text-xs text-gray-500">Simple stress relief. Pop the bubbles to calm your mind.</p>
              </div>
            </button>

            <button 
              onClick={() => setActiveGame('memory')}
              className="flex items-center gap-4 p-4 rounded-2xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all text-left group"
            >
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Brain className="w-6 h-6 text-indigo-500" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Memory Match</h3>
                <p className="text-xs text-gray-500">A gentle mind game to help refocus your thoughts.</p>
              </div>
            </button>
          </div>
        ) : (
          <div>
            <button 
              onClick={() => setActiveGame(null)}
              className="mb-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-gray-600 flex items-center gap-1"
            >
              ← Back to games
            </button>
            {activeGame === 'bubble' ? <BubblePop /> : <MemoryGame />}
          </div>
        )}
      </div>
    </motion.div>
  );
};
