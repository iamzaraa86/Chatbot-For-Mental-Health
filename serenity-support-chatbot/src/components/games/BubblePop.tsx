import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const BubblePop = () => {
  const [bubbles, setBubbles] = useState<{ id: number; x: number; y: number; size: number; color: string }[]>([]);
  const [score, setScore] = useState(0);

  const colors = ['bg-rose-200', 'bg-blue-200', 'bg-emerald-200', 'bg-amber-200', 'bg-violet-200'];

  const addBubble = () => {
    const id = Date.now();
    const x = Math.random() * 80 + 10; // 10% to 90%
    const y = Math.random() * 80 + 10;
    const size = Math.random() * 40 + 40; // 40px to 80px
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    setBubbles(prev => [...prev, { id, x, y, size, color }]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (bubbles.length < 15) addBubble();
    }, 1000);
    return () => clearInterval(interval);
  }, [bubbles]);

  const popBubble = (id: number) => {
    setBubbles(prev => prev.filter(b => b.id !== id));
    setScore(s => s + 1);
    // Add a new one immediately for satisfaction
    addBubble();
  };

  return (
    <div className="relative w-full h-64 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 cursor-crosshair">
      <div className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 z-10">
        Pops: {score}
      </div>
      <AnimatePresence>
        {bubbles.map(bubble => (
          <motion.button
            key={bubble.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            onClick={() => popBubble(bubble.id)}
            className={`absolute rounded-full shadow-sm border border-white/50 ${bubble.color}`}
            style={{
              left: `${bubble.x}%`,
              top: `${bubble.y}%`,
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              marginLeft: `-${bubble.size / 2}px`,
              marginTop: `-${bubble.size / 2}px`,
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </AnimatePresence>
      <div className="absolute bottom-4 w-full text-center text-[10px] text-gray-400 font-medium">
        Tap the bubbles to release stress
      </div>
    </div>
  );
};
