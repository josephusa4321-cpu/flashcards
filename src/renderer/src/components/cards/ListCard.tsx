import { ListCard as ListCardType } from '../../types';

export function ListCard({ card, isFlipped }: { card: ListCardType; isFlipped: boolean }) {
  const items = card.items ?? card.back ?? [];

  return (
    <div className="flex flex-col items-center justify-center min-h-full p-8 gap-8">
      <h3 className="text-2xl font-bold text-teal-500 uppercase tracking-tighter">{card.front}</h3>

      <div className="w-full max-w-sm space-y-3">
        {items.map((item, i) => (
          <div
            key={i}
            className={`
              p-4 rounded-xl transition-all duration-300 transform
              ${isFlipped 
                ? 'bg-teal-600/10 text-teal-100 translate-x-0 opacity-100' 
                : 'bg-white/5 text-transparent -translate-x-4 opacity-0'
              }
            `}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <span className="font-mono text-teal-500/50 mr-3">{String(i + 1).padStart(2, '0')}</span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
