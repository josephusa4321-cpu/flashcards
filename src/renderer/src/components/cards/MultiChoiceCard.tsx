import { useState } from 'react';
import { MultiChoice } from '../../types';

export function MultiChoiceCard({
  card,
  isFlipped,
  onResult
}: {
  card: MultiChoice;
  isFlipped: boolean;
  onResult: (res: 'correct' | 'incorrect') => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (option: string) => {
    if (selected || isFlipped) return;
    setSelected(option);
    onResult(option === card.answer ? 'correct' : 'incorrect');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-full p-6 md:p-10 w-full gap-8">
      <h2 className="text-2xl font-semibold text-center max-w-lg">{card.question}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-md">
        {card.options.map((opt) => {
          const isCorrect = opt === card.answer;
          const isSelected = opt === selected;
          
          let bgColor = 'bg-white/5 hover:bg-white/10';
          if (selected) {
            if (isCorrect) bgColor = 'bg-green-600/40 border-green-500 text-green-200';
            else if (isSelected) bgColor = 'bg-red-600/40 border-red-500 text-red-200';
          }

          return (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              disabled={!!selected || isFlipped}
              className={`
                p-4 rounded-xl border-2 border-transparent transition-all text-left font-medium
                ${bgColor}
              `}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
