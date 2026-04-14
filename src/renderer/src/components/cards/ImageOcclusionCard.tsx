import { useState } from 'react';
import { ImageOcclusion, OcclusionRect } from '../../types';

export function ImageOcclusionCard({ 
  card, 
  isFlipped,
  onResult
}: { 
  card: ImageOcclusion; 
  isFlipped: boolean;
  onResult?: (res: 'correct' | 'incorrect') => void;
}) {
  const [revealed, setRevealedIds] = useState<Set<string>>(new Set());

  // Image source: base64 > URL > relative path
  const src = card.imageData
    ? `data:image/png;base64,${card.imageData}`
    : card.imageUrl ?? card.imagePath ?? '';

  const toggle = (id: string) => {
    if (isFlipped) return;
    setRevealedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else {
        next.add(id);
        // Automatically mark as evaluated if at least one is revealed
        if (onResult && next.size === 1) onResult('correct');
      }
      return next;
    });
  };

  const allRevealed = isFlipped;

  return (
    <div className="relative w-full select-none flex flex-col items-center">
      <div className="relative overflow-hidden rounded-2xl shadow-2xl border border-white/10">
        <img 
          src={src} 
          alt="Diagrama" 
          className="w-full max-h-[60vh] object-contain bg-black/20" 
          draggable={false} 
        />

        {card.occlusions.map((rect: OcclusionRect) => {
          const isVisible = !allRevealed && !revealed.has(rect.id);
          return (
            <button
              key={rect.id}
              aria-label={isVisible ? `Oclusión ${rect.id}` : rect.label}
              onClick={() => toggle(rect.id)}
              style={{
                position: 'absolute',
                left:   `${rect.x}%`,
                top:    `${rect.y}%`,
                width:  `${rect.width}%`,
                height: `${rect.height}%`,
              }}
              className={`
                rounded-md border-2 transition-all duration-300 text-sm font-bold flex items-center justify-center
                ${isVisible
                  ? 'bg-teal-600 border-teal-400 text-transparent cursor-pointer hover:bg-teal-500 hover:scale-105'
                  : 'bg-teal-600/20 border-teal-400 text-teal-300 cursor-default'
                }
              `}
            >
              {!isVisible && <span>{rect.label}</span>}
            </button>
          );
        })}
      </div>
      
      {!allRevealed && revealed.size === 0 && (
        <p className="mt-4 text-teal-400/60 text-sm animate-pulse">Haz clic en los cuadros para revelar</p>
      )}
    </div>
  );
}
