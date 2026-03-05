import React from 'react';
import { Wind, Footprints, PenLine, Heart } from 'lucide-react';

interface ExerciseProps {
  type: 'breathing' | 'grounding' | 'journaling' | 'affirmation';
  onClose: () => void;
}

export const ExerciseCard: React.FC<ExerciseProps> = ({ type, onClose }) => {
  const content = {
    breathing: {
      title: '4-7-8 Breathing',
      icon: <Wind className="w-6 h-6 text-blue-500" />,
      steps: [
        'Inhale quietly through your nose for 4 seconds.',
        'Hold your breath for 7 seconds.',
        'Exhale forcefully through your mouth for 8 seconds.',
        'Repeat 4 times.'
      ],
      color: 'bg-blue-50 border-blue-100'
    },
    grounding: {
      title: '5-4-3-2-1 Grounding',
      icon: <Footprints className="w-6 h-6 text-emerald-500" />,
      steps: [
        '5 things you can see.',
        '4 things you can touch.',
        '3 things you can hear.',
        '2 things you can smell.',
        '1 thing you can taste.'
      ],
      color: 'bg-emerald-50 border-emerald-100'
    },
    journaling: {
      title: 'Gratitude Journaling',
      icon: <PenLine className="w-6 h-6 text-amber-500" />,
      steps: [
        'Take a moment to breathe.',
        'Write down one thing that went well today.',
        'Write down one person you are thankful for.',
        'Reflect on how these things make you feel.'
      ],
      color: 'bg-amber-50 border-amber-100'
    },
    affirmation: {
      title: 'Positive Affirmation',
      icon: <Heart className="w-6 h-6 text-rose-500" />,
      steps: [
        '"I am doing my best, and that is enough."',
        '"I have the strength to get through this."',
        '"My feelings are valid and I deserve peace."',
        'Repeat these to yourself slowly.'
      ],
      color: 'bg-rose-50 border-rose-100'
    }
  };

  const active = content[type];

  return (
    <div className={`p-6 rounded-2xl border ${active.color} shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {active.icon}
          <h3 className="font-semibold text-gray-900">{active.title}</h3>
        </div>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          ✕
        </button>
      </div>
      <ul className="space-y-2">
        {active.steps.map((step, i) => (
          <li key={i} className="text-sm text-gray-700 flex gap-2">
            <span className="font-medium text-gray-400">{i + 1}.</span>
            {step}
          </li>
        ))}
      </ul>
    </div>
  );
};
