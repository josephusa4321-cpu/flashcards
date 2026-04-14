import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useStorage } from '../../hooks/useStorage';

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const { storeGet, storeSet } = useStorage();

  useEffect(() => {
    storeGet<'light' | 'dark'>('theme').then((t) => {
      if (t) {
        setTheme(t);
        document.documentElement.setAttribute('data-theme', t);
        if (t === 'dark') document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
      }
    });
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    storeSet('theme', next);
    document.documentElement.setAttribute('data-theme', next);
    if (next === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  };

  return (
    <button
      onClick={toggle}
      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-teal-400"
      aria-label="Alternar tema"
    >
      {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
