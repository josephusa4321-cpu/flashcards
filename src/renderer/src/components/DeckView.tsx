import { motion, AnimatePresence } from 'framer-motion';
import { Layers, X, Trophy, RotateCcw, Home, Shuffle as ShuffleIcon } from 'lucide-react';
import { Button } from './ui/Button';
import { ProgressBar } from './ui/ProgressBar';
import { NavControls } from './ui/NavControls';
import { CardContainer } from './CardContainer';
import { DeckState } from '../types';
import { useKeyboard } from '../hooks/useKeyboard';

interface DeckViewProps {
  state: DeckState;
  dispatch: React.Dispatch<any>;
  onExit: () => void;
}

export function DeckView({ state, dispatch, onExit }: DeckViewProps) {
  const currentCard = state.cards[state.currentIndex];

  useKeyboard({
    onFlip: () => dispatch({ type: 'FLIP' }),
    onNext: () => dispatch({ type: 'NEXT' }),
    onPrev: () => dispatch({ type: 'PREV' }),
    onShuffle: () => dispatch({ type: 'SHUFFLE' }),
  }, state.isDeckComplete);

  if (state.isDeckComplete) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center h-full p-10 max-w-2xl mx-auto gap-8 text-center"
      >
        <div className="p-6 bg-teal-600 rounded-3xl shadow-2xl shadow-teal-900/40 mb-4">
          <Trophy size={64} className="text-white" />
        </div>
        
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">¡Mazo Completado!</h2>
          <p className="text-white/40 text-lg uppercase tracking-widest">{state.deckName}</p>
        </div>

        <div className="grid grid-cols-3 gap-6 w-full py-8 border-y border-white/10">
          <div>
            <p className="text-3xl font-bold text-green-400">{state.score.correct}</p>
            <p className="text-xs text-white/30 font-bold uppercase tracking-tighter">Correctas</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-red-400">{state.score.incorrect}</p>
            <p className="text-xs text-white/30 font-bold uppercase tracking-tighter">Incorrectas</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white/50">{state.cards.length}</p>
            <p className="text-xs text-white/30 font-bold uppercase tracking-tighter">Total</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full max-w-xs">
          <Button onClick={() => dispatch({ type: 'RESET' })} size="lg">
             <RotateCcw size={20} className="mr-2" /> Reiniciar en orden
          </Button>
          <Button variant="secondary" onClick={() => dispatch({ type: 'SHUFFLE' })} size="lg">
             <ShuffleIcon size={20} className="mr-2" /> Mezclar y reiniciar
          </Button>
          <Button variant="ghost" onClick={onExit}>
             <Home size={20} className="mr-2" /> Volver a biblioteca
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full items-center p-6 gap-8">
      <header className="w-full max-w-4xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-teal-600/20 rounded-lg">
            <Layers className="text-teal-400" size={18} />
          </div>
          <span className="text-sm font-bold truncate max-w-[200px] text-white/40">{state.deckName}</span>
        </div>

        <button 
          onClick={onExit}
          className="p-2 hover:bg-white/10 rounded-xl transition-colors text-white/20 hover:text-red-400"
        >
          <X size={24} />
        </button>
      </header>

      <div className="w-full max-w-2xl">
        <ProgressBar current={state.currentIndex + 1} total={state.cards.length} />
      </div>

      <main className="flex-1 w-full flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={state.currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="w-full flex justify-center"
          >
            <CardContainer 
              card={currentCard} 
              isFlipped={state.isFlipped}
              onResult={(res) => dispatch({ type: 'SET_RESULT', payload: res })}
            />
          </motion.div>
        </AnimatePresence>
      </main>

      <NavControls 
        onNext={() => dispatch({ type: 'NEXT' })}
        onPrev={() => dispatch({ type: 'PREV' })}
        onFlip={() => dispatch({ type: 'FLIP' })}
        canPrev={state.currentIndex > 0}
        canNext={true} // NEXT is always available until complete
      />
    </div>
  );
}
