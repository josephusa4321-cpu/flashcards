import { BasicCard as BasicCardType } from '../../types';

export function BasicCard({ card, isFlipped }: { card: BasicCardType; isFlipped: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-8 text-center gap-6">
      <div className="space-y-2">
        <h3 className="text-teal-500 text-xs font-bold tracking-widest uppercase">Anverso</h3>
        <p className="text-2xl md:text-3xl font-medium leading-tight">
          {card.front}
        </p>
      </div>

      {isFlipped && (
        <div className="w-full border-t border-white/10 pt-6 animate-fade-in">
          <h3 className="text-teal-400 text-xs font-bold tracking-widest uppercase mb-2">Reverso</h3>
          <p className="text-xl md:text-2xl text-white/90">
            {card.back}
          </p>
        </div>
      )}
    </div>
  );
}
