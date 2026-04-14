import { useState } from 'react';
import { DeckLibrary } from './components/DeckLibrary';
import { JsonEditor } from './components/JsonEditor';
import { DeckView } from './components/DeckView';
import { useDeck } from './hooks/useDeck';
import { FlashCard } from './types';

type View = 'library' | 'editor' | 'deck';

function App() {
  const [view, setView] = useState<View>('library');
  const [state, dispatch] = useDeck();

  const handleLoadDeck = (cards: FlashCard[], name: string) => {
    dispatch({ type: 'LOAD_DECK', payload: { cards, name } });
    setView('deck');
  };

  return (
    <div className="h-screen w-screen bg-[#0f0f0f] text-white overflow-hidden font-sans selection:bg-teal-500/30">
      {view === 'library' && (
        <DeckLibrary 
          onLoadDeck={handleLoadDeck}
          onGoToEditor={() => setView('editor')}
        />
      )}

      {view === 'editor' && (
        <JsonEditor 
          onBack={() => setView('library')}
          onLoadDeck={handleLoadDeck}
        />
      )}

      {view === 'deck' && (
        <DeckView 
          state={state}
          dispatch={dispatch}
          onExit={() => setView('library')}
        />
      )}
    </div>
  );
}

export default App;
