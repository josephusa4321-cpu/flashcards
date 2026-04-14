export type CardType =
  | 'basic' | 'reversed' | 'cloze' | 'multichoice'
  | 'list'  | 'true_false' | 'type_in' | 'image_occlusion' | 'diagram';

export interface BaseCard { id: string; type: CardType; }

export interface BasicCard    extends BaseCard { type: 'basic';       front: string; back: string; }
export interface ClozeCard    extends BaseCard { type: 'cloze';       text: string; }
export interface MultiChoice  extends BaseCard { type: 'multichoice'; question: string; options: string[]; answer: string; }
export interface ListCard     extends BaseCard {
  type: 'list';
  front: string;
  items?: string[];
  back?: string[];
}
export interface TrueFalse    extends BaseCard { type: 'true_false';  statement: string; answer: boolean; }
export interface TypeIn       extends BaseCard { type: 'type_in';     question: string;  answer: string; }

// Image Occlusion
export interface OcclusionRect {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
}
export interface ImageOcclusion extends BaseCard {
  type: 'image_occlusion';
  imageData?: string;
  imageUrl?:  string;
  imagePath?: string;
  occlusions: OcclusionRect[];
}

// Diagram (Mermaid)
export interface DiagramCard extends BaseCard {
  type: 'diagram';
  front: string;
  diagram: string;
  back?: string;
}

export type FlashCard =
  | BasicCard | ClozeCard | MultiChoice | ListCard
  | TrueFalse | TypeIn | ImageOcclusion | DiagramCard;

export interface DeckState {
  cards: FlashCard[];
  currentIndex: number;
  isFlipped: boolean;
  cardResult: 'idle' | 'correct' | 'incorrect';
  score: { correct: number; incorrect: number; skipped: number };
  isDeckComplete: boolean;
  deckName: string;
}

export interface RecentDeck {
  name: string;
  filePath: string;
  lastOpened: string;
  cardCount: number;
}

declare global {
  interface Window {
    electronAPI: {
      saveDeck:    (d: { name: string; cards: FlashCard[] }) => Promise<{ success: boolean; filePath?: string }>;
      openDeck:    () => Promise<{ success: boolean; content?: string; filePath?: string; name?: string }>;
      saveLocal:   (d: { name: string; cards: FlashCard[] }) => Promise<{ success: boolean }>;
      getRecent:   () => Promise<RecentDeck[]>;
      removeRecent:(filePath: string) => Promise<void>;
      storeGet:    (key: string) => Promise<unknown>;
      storeSet:    (key: string, value: unknown) => Promise<void>;
    };
  }
}
