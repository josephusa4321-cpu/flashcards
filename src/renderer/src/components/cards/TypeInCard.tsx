import { useState, useRef } from 'react';
import { TypeIn } from '../../types';
import { Button } from '../ui/Button';

export function TypeInCard({
  card,
  isFlipped,
  onResult
}: {
  card: TypeIn;
  isFlipped: boolean;
  onResult: (res: 'correct' | 'incorrect') => void;
}) {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (submitted || isFlipped || !input.trim()) return;
    
    setSubmitted(true);
    const isCorrect = input.trim().toLowerCase() === card.answer.toLowerCase();
    onResult(isCorrect ? 'correct' : 'incorrect');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-full p-10 gap-8 w-full">
      <h2 className="text-2xl font-semibold text-center">{card.question}</h2>

      <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-4">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={submitted || isFlipped}
          autoFocus
          autoComplete="off"
          className={`
            w-full p-4 rounded-xl bg-white/5 border-2 outline-none transition-all text-center text-xl
            ${submitted 
              ? (input.toLowerCase() === card.answer.toLowerCase() ? 'border-green-500 text-green-300' : 'border-red-500 text-red-300')
              : 'border-white/10 focus:border-teal-500 focus:bg-white/10'
            }
          `}
          placeholder="Escribe tu respuesta..."
        />

        {!submitted && !isFlipped && (
          <Button type="submit" disabled={!input.trim()}>
            VERIFICAR
          </Button>
        )}

        {isFlipped && (
          <div className="mt-4 p-4 rounded-xl bg-teal-600/10 border border-teal-500/30 animate-fade-in text-center">
            <span className="text-teal-400 text-xs font-bold uppercase block mb-1">Respuesta correcta</span>
            <span className="text-xl font-medium">{card.answer}</span>
          </div>
        )}
      </form>
    </div>
  );
}
