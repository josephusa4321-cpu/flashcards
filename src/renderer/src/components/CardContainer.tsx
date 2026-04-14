import { motion, AnimatePresence } from 'framer-motion';
import { FlashCard } from '../types';

// Renderers
import { BasicCard } from './cards/BasicCard';
import { ClozeCard } from './cards/ClozeCard';
import { MultiChoiceCard } from './cards/MultiChoiceCard';
import { ListCard } from './cards/ListCard';
import { TrueFalseCard } from './cards/TrueFalseCard';
import { TypeInCard } from './cards/TypeInCard';
import { DiagramCard } from './cards/DiagramCard';
import { ImageOcclusionCard } from './cards/ImageOcclusionCard';

interface CardContainerProps {
  card: FlashCard;
  isFlipped: boolean;
  onResult: (res: 'correct' | 'incorrect') => void;
}

export function CardContainer({ card, isFlipped, onResult }: CardContainerProps) {
  // Check for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderCardContent = () => {
    switch (card.type) {
      case 'basic':
        return <BasicCard card={card} isFlipped={isFlipped} />;
      case 'cloze':
        return <ClozeCard card={card} isFlipped={isFlipped} />;
      case 'multichoice':
        return <MultiChoiceCard card={card} isFlipped={isFlipped} onResult={onResult} />;
      case 'list':
        return <ListCard card={card} isFlipped={isFlipped} />;
      case 'true_false':
        return <TrueFalseCard card={card} isFlipped={isFlipped} onResult={onResult} />;
      case 'type_in':
        return <TypeInCard card={card} isFlipped={isFlipped} onResult={onResult} />;
      case 'diagram':
        return <DiagramCard card={card} isFlipped={isFlipped} />;
      case 'image_occlusion':
        return <ImageOcclusionCard card={card} isFlipped={isFlipped} onResult={onResult} />;
      default:
        return <div className="p-8 text-center text-red-400">Tipo de carta desconocido: {(card as any).type}</div>;
    }
  };

  if (prefersReducedMotion) {
    return (
      <div className="w-full max-w-2xl min-h-[320px] bg-white/5 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={isFlipped ? 'back' : 'front'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full"
          >
            {renderCardContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl perspective-[1200px]">
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 40 }}
        className="relative w-full min-h-[320px] transition-all duration-500 preserve-3d"
      >
        {/* Front */}
        <div className={`absolute inset-0 w-full h-full backface-hidden bg-white/5 rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col items-center justify-center ${isFlipped ? 'pointer-events-none' : ''}`}>
           {renderCardContent()}
        </div>

        {/* Back (for cards that use the flip to reveal text instead of internal state) */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden bg-white/5 rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col items-center justify-center rotate-y-180"
        >
           {/* We render the same content, the component itself handles the isFlipped logic */}
           {renderCardContent()}
        </div>
      </motion.div>
    </div>
  );
}
