import { useReducer } from 'react';
import { FlashCard, DeckState } from '../types';
import { shuffle } from '../utils/shuffle';

type Action =
  | { type: 'LOAD_DECK';    payload: { cards: FlashCard[]; name: string } }
  | { type: 'FLIP' }
  | { type: 'NEXT' }
  | { type: 'PREV' }
  | { type: 'SHUFFLE' }
  | { type: 'SET_RESULT';   payload: 'correct' | 'incorrect' }
  | { type: 'RESET' }
  | { type: 'MARK_COMPLETE' };

const initialState: DeckState = {
  cards: [],
  currentIndex: 0,
  isFlipped: false,
  cardResult: 'idle',
  score: { correct: 0, incorrect: 0, skipped: 0 },
  isDeckComplete: false,
  deckName: '',
};

function deckReducer(state: DeckState, action: Action): DeckState {
  switch (action.type) {
    case 'LOAD_DECK':
      return {
        ...initialState,
        cards: action.payload.cards,
        deckName: action.payload.name,
      };

    case 'FLIP': {
      const card = state.cards[state.currentIndex];
      // Rule: for interactive cards, flip is only allowed after evaluation
      const interactiveTypes = ['multichoice', 'type_in', 'true_false', 'image_occlusion'];
      if (interactiveTypes.includes(card.type) && state.cardResult === 'idle') {
        return state;
      }
      return { ...state, isFlipped: !state.isFlipped };
    }

    case 'NEXT': {
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.cards.length) {
        return { ...state, isDeckComplete: true };
      }
      return {
        ...state,
        currentIndex: nextIndex,
        isFlipped: false,
        cardResult: 'idle',
      };
    }

    case 'PREV': {
      const prevIndex = Math.max(0, state.currentIndex - 1);
      return {
        ...state,
        currentIndex: prevIndex,
        isFlipped: false,
        cardResult: 'idle',
      };
    }

    case 'SHUFFLE':
      return {
        ...state,
        cards: shuffle(state.cards),
        currentIndex: 0,
        isFlipped: false,
        cardResult: 'idle',
      };

    case 'SET_RESULT':
      return {
        ...state,
        cardResult: action.payload,
        score: {
          ...state.score,
          correct: action.payload === 'correct' ? state.score.correct + 1 : state.score.correct,
          incorrect: action.payload === 'incorrect' ? state.score.incorrect + 1 : state.score.incorrect,
        },
      };

    case 'RESET':
      return {
        ...state,
        currentIndex: 0,
        isFlipped: false,
        cardResult: 'idle',
        score: { correct: 0, incorrect: 0, skipped: 0 },
        isDeckComplete: false,
      };

    default:
      return state;
  }
}

export function useDeck() {
  return useReducer(deckReducer, initialState);
}
