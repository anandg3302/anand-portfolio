import { Moon, SunMedium } from 'lucide-react';

type Props = {
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
};

export default function ThemeToggle({ theme, setTheme }: Props) {
  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-950/50 text-slate-100 transition hover:border-violet-400 hover:text-violet-300 light:bg-white/70 light:text-slate-900"
    >
      {theme === 'dark' ? <SunMedium size={20} /> : <Moon size={20} />}
    </button>
  );
}
