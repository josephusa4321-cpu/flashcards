import { ClozeCard as ClozeCardType } from '../../types';

export function ClozeCard({ card, isFlipped }: { card: ClozeCardType; isFlipped: boolean }) {
  // Parse something like "Hello {{c1::world}}"
  const parts = card.text.split(/(\{\{c\d::.*?\}\})/g);

  return (
    <div className="flex flex-col items-center justify-center min-h-full p-8 text-center">
      <div className="text-xl md:text-2xl leading-relaxed max-w-xl">
        {parts.map((part, index) => {
          const match = part.match(/\{\{c\d::(.*?)\}\}/);
          if (match) {
            const answer = match[1];
            return (
              <span
                key={index}
                className={`
                  inline-block px-2 mx-1 rounded-md transition-all duration-300
                  ${isFlipped ? 'bg-teal-600/20 text-teal-300' : 'bg-teal-500 text-transparent'}
                `}
              >
                {answer}
              </span>
            );
          }
          return <span key={index}>{part}</span>;
        })}
      </div>
    </div>
  );
}
