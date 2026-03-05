import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

const EMOJIS = ['🌸', '🍃', '☁️', '🌊', '🌙', '⭐', '☀️', '🌈'];

export const MemoryGame = () => {
  const [cards, setCards] = useState<{ id: number; emoji: string; isFlipped: boolean; isMatched: boolean }[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const initGame = () => {
    const deck = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(deck);
    setFlippedIndices([]);
    setMoves(0);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[first].isMatched = true;
          matchedCards[second].isMatched = true;
          setCards(matchedCards);
          setFlippedIndices([]);
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[first].isFlipped = false;
          resetCards[second].isFlipped = false;
          setCards(resetCards);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
          Moves: {moves}
        </div>
        <button 
          onClick={initGame}
          className="text-[10px] font-bold uppercase tracking-widest text-rose-500 hover:text-rose-600"
        >
          Reset
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {cards.map((card, index) => (
          <motion.button
            key={card.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCardClick(index)}
            className={`aspect-square rounded-xl flex items-center justify-center text-2xl transition-colors ${
              card.isFlipped || card.isMatched 
                ? 'bg-rose-50 border-rose-100' 
                : 'bg-gray-100 border-gray-200'
            } border`}
          >
            {(card.isFlipped || card.isMatched) ? card.emoji : '?'}
          </motion.button>
        ))}
      </div>
    </div>
  );
};
