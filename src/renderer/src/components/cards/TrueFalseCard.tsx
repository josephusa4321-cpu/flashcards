import { useState } from 'react';
import { TrueFalse } from '../../types';

export function TrueFalseCard({
  card,
  isFlipped,
  onResult
}: {
  card: TrueFalse;
  isFlipped: boolean;
  onResult: (res: 'correct' | 'incorrect') => void;
}) {
  const [selected, setSelected] = useState<boolean | null>(null);

  const handleSelect = (val: boolean) => {
    if (selected !== null || isFlipped) return;
    setSelected(val);
    onResult(val === card.answer ? 'correct' : 'incorrect');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-full p-10 gap-10">
      <div className="bg-white/5 p-8 rounded-2xl border border-white/10 max-w-lg">
        <p className="text-2xl font-medium text-center italic">"{card.statement}"</p>
      </div>

      <div className="flex gap-6 w-full max-w-sm">
        {[true, false].map((val) => {
          const isCorrect = val === card.answer;
          const isSelected = val === selected;
          
          let btnClass = 'bg-white/5 hover:bg-white/10 text-white';
          if (selected !== null) {
            if (isCorrect) btnClass = 'bg-green-600/40 border-green-500 text-green-200';
            else if (isSelected) btnClass = 'bg-red-600/40 border-red-500 text-red-200';
          }

          return (
            <button
              key={val ? 'T' : 'F'}
              onClick={() => handleSelect(val)}
              disabled={selected !== null || isFlipped}
              className={`
                flex-1 py-4 rounded-xl border-2 border-transparent transition-all font-bold text-lg
                ${btnClass}
              `}
            >
              {val ? 'VERDADERO' : 'FALSO'}
            </button>
          );
        })}
      </div>
    </div>
  );
}
