import { FlashCard } from '../types';

export function useStorage() {
  const saveDeck = (name: string, cards: FlashCard[]) => {
    return window.electronAPI?.saveDeck({ name, cards }) ?? Promise.resolve({ success: false });
  };

  const openDeck = () => {
    return window.electronAPI?.openDeck() ?? Promise.resolve({ success: false });
  };

  const saveLocal = (name: string, cards: FlashCard[]) => {
    return window.electronAPI?.saveLocal({ name, cards }) ?? Promise.resolve({ success: false });
  };

  const getRecent = () => {
    return window.electronAPI?.getRecent() ?? Promise.resolve([]);
  };

  const removeRecent = (filePath: string) => {
    return window.electronAPI?.removeRecent(filePath) ?? Promise.resolve();
  };

  const storeGet = <T>(key: string) => {
    return (window.electronAPI?.storeGet(key) as Promise<T>) ?? Promise.resolve(null as any);
  };

  const storeSet = (key: string, value: unknown) => {
    return window.electronAPI?.storeSet(key, value) ?? Promise.resolve();
  };

  return {
    saveDeck,
    openDeck,
    saveLocal,
    getRecent,
    removeRecent,
    storeGet,
    storeSet,
  };
}
