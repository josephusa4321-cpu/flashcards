import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';
import { DiagramCard as DiagramCardType } from '../../types';

mermaid.initialize({
  startOnLoad: false,
  theme: document.documentElement.getAttribute('data-theme') === 'dark'
    ? 'dark' : 'default',
  securityLevel: 'loose',
});

export function DiagramCard({
  card,
  isFlipped,
}: {
  card: DiagramCardType;
  isFlipped: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const id = `mermaid-${card.id.replace(/[^a-zA-Z0-9]/g, '-')}`;
    
    // Clear previous content
    ref.current.innerHTML = '';
    
    try {
      mermaid.render(id, card.diagram).then(({ svg }) => {
        if (ref.current) ref.current.innerHTML = svg;
      });
    } catch (err) {
      console.error('Mermaid render error:', err);
      if (ref.current) ref.current.innerHTML = `<p class="text-red-500">Error rendering diagram: ${(err as Error).message}</p>`;
    }
  }, [card.diagram, card.id]);

  return (
    <div className="flex flex-col gap-6 w-full p-6 items-center">
      <p className="text-xl font-medium text-center text-teal-100">{card.front}</p>
      
      <div
        ref={ref}
        className="w-full overflow-auto rounded-xl bg-white/5 p-6 border border-white/10 flex justify-center items-center min-h-[200px]"
        aria-label="Diagrama Mermaid"
      />

      {isFlipped && card.back && (
        <div className="w-full border-t border-white/10 pt-4 animate-fade-in text-center">
          <p className="text-lg text-teal-400">
            {card.back}
          </p>
        </div>
      )}
    </div>
  );
}
