import { useState } from 'react';
import { Button } from './ui/Button';
import { ArrowLeft, Play, Info } from 'lucide-react';
import { parseJson } from '../utils/parseJson';
import { FlashCard } from '../types';

const DEFAULT_JSON = `[
  {
    "type": "basic",
    "front": "¿Qué es la anomia según Durkheim?",
    "back": "Estado de desregulación social donde las normas pierden fuerza para guiar la conducta."
  },
  {
    "type": "reversed",
    "front": "Émile Durkheim",
    "back": "Sociólogo autor de 'El Suicidio' (1897) y 'La División del Trabajo Social'."
  },
  {
    "type": "cloze",
    "text": "La anomia ocurre cuando las {{c1::normas sociales}} se debilitan tras un cambio abrupto."
  },
  {
    "type": "multichoice",
    "question": "¿En qué año publicó Durkheim 'El Suicidio'?",
    "options": ["1890", "1897", "1905", "1912"],
    "answer": "1897"
  },
  {
    "type": "list",
    "front": "3 efectos psicosociales de la anomia",
    "items": ["Aislamiento", "Frustración", "Desorientación"]
  },
  {
    "type": "true_false",
    "statement": "Para Durkheim, la anomia representa libertad absoluta del individuo.",
    "answer": false
  },
  {
    "type": "type_in",
    "question": "Escribe el apellido del autor de 'La División del Trabajo Social'.",
    "answer": "Durkheim"
  },
  {
    "type": "diagram",
    "front": "¿Cómo funciona el ciclo de vida de React?",
    "diagram": "flowchart TD\\n  A[Montaje] --> B[render]\\n  B --> C[componentDidMount]\\n  C --> D[Actualización]\\n  D --> E[componentDidUpdate]\\n  E --> F[Desmontaje]\\n  F --> G[componentWillUnmount]",
    "back": "El ciclo tiene 3 fases: montaje, actualización y desmontaje."
  }
]`;

interface JsonEditorProps {
  onBack: () => void;
  onLoadDeck: (cards: FlashCard[], name: string) => void;
}

export function JsonEditor({ onBack, onLoadDeck }: JsonEditorProps) {
  const [json, setJson] = useState(DEFAULT_JSON);
  const [error, setError] = useState<string | null>(null);

  const handleLoad = () => {
    const { cards, errors } = parseJson(json);
    if (cards.length > 0) {
      onLoadDeck(cards, 'Mazo Pegado');
    } else {
      setError(errors[0] || 'Error desconocido');
    }
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-6 md:p-10 gap-6">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-xl transition-colors text-white/60">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-bold">Pegar JSON</h2>
      </div>

      <div className="flex-1 relative">
        <textarea
          value={json}
          onChange={(e) => {
            setJson(e.target.value);
            setError(null);
          }}
          className="w-full h-full p-6 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-teal-500/50 transition-colors font-mono text-sm leading-relaxed resize-none"
          placeholder="Pegue aquí su array de cartas..."
        />
        
        {error && (
          <div className="absolute bottom-6 left-6 right-6 p-4 bg-red-600/20 border border-red-500/50 rounded-xl text-red-300 text-sm animate-fade-in flex items-start gap-3">
            <Info size={18} className="shrink-0 mt-0.5" />
            {error}
          </div>
        )}
      </div>

      <footer className="flex justify-end gap-4">
        <Button variant="secondary" onClick={() => setJson('')}>
          Limpiar
        </Button>
        <Button onClick={handleLoad} className="min-w-[150px]">
          <Play size={18} className="mr-2" />
          Cargar Mazo
        </Button>
      </footer>
    </div>
  );
}
