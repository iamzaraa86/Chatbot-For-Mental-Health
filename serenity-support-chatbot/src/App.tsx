import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageCircle, ShieldAlert, Heart, Info, Gamepad2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getChatResponse, ChatMessage } from './services/geminiService';
import { ExerciseCard } from './components/ExerciseCard';
import { GameCenter } from './components/GameCenter';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi there. I'm Serenity, your mental health support companion. How are you feeling today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeExercise, setActiveExercise] = useState<'breathing' | 'grounding' | 'journaling' | 'affirmation' | null>(null);
  const [showGames, setShowGames] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, showGames, activeExercise]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const response = await getChatResponse([...messages, userMessage]);
    
    setIsLoading(false);
    setMessages(prev => [...prev, { role: 'model', text: response.reply }]);
    setDetectedEmotion(response.emotion);

    if (response.exerciseSuggestion) {
      const suggestion = response.exerciseSuggestion.toLowerCase();
      if (suggestion.includes('breathing')) setActiveExercise('breathing');
      else if (suggestion.includes('grounding')) setActiveExercise('grounding');
      else if (suggestion.includes('journaling')) setActiveExercise('journaling');
      else if (suggestion.includes('affirmation')) setActiveExercise('affirmation');
      else if (suggestion.includes('game') || suggestion.includes('distraction')) setShowGames(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-gray-900 font-sans selection:bg-rose-100">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-10 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            </div>
            <div>
              <h1 className="font-semibold text-lg tracking-tight">Serenity</h1>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Support Companion</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {detectedEmotion && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-full text-[10px] font-bold uppercase tracking-widest text-gray-400"
              >
                Mood: {detectedEmotion}
              </motion.div>
            )}
            <button 
              onClick={() => setShowGames(!showGames)}
              className={cn(
                "p-2 rounded-full transition-all",
                showGames ? "bg-indigo-50 text-indigo-600" : "text-gray-400 hover:text-gray-600"
              )}
            >
              <Gamepad2 className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <Info className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto pt-24 pb-32 px-6">
        {/* Chat Area */}
        <div 
          ref={scrollRef}
          className="space-y-8 min-h-[60vh]"
        >
          <AnimatePresence mode="popLayout">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex flex-col",
                  msg.role === 'user' ? "items-end" : "items-start"
                )}
              >
                <div className={cn(
                  "max-w-[85%] px-5 py-3.5 rounded-2xl text-[15px] leading-relaxed",
                  msg.role === 'user' 
                    ? "bg-gray-900 text-white rounded-tr-none" 
                    : "bg-white border border-gray-100 text-gray-800 rounded-tl-none shadow-sm"
                )}>
                  {msg.text}
                </div>
                <span className="text-[10px] text-gray-400 mt-1.5 font-medium uppercase tracking-tighter">
                  {msg.role === 'user' ? 'You' : 'Serenity'}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <div className="flex items-center gap-2 text-gray-400">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span className="text-xs font-medium italic">Serenity is listening...</span>
            </div>
          )}

          <AnimatePresence>
            {showGames && (
              <div className="pt-4">
                <GameCenter onClose={() => setShowGames(false)} />
              </div>
            )}
          </AnimatePresence>

          {activeExercise && (
            <div className="pt-4">
              <ExerciseCard 
                type={activeExercise} 
                onClose={() => setActiveExercise(null)} 
              />
            </div>
          )}
        </div>
      </main>

      {/* Input Area */}
      <footer className="fixed bottom-0 w-full bg-white border-t border-gray-100 p-6 z-10">
        <div className="max-w-3xl mx-auto">
          <form 
            onSubmit={handleSend}
            className="relative flex items-center"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="How are you feeling right now?"
              className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 pr-16 text-[15px] focus:ring-2 focus:ring-rose-100 transition-all outline-none placeholder:text-gray-400"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 p-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
          
          <div className="mt-4 flex items-center justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <div className="flex items-center gap-1.5">
              <ShieldAlert className="w-3 h-3" />
              Not a medical tool
            </div>
            <div className="flex items-center gap-1.5">
              <MessageCircle className="w-3 h-3" />
              Crisis? Call 988
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
