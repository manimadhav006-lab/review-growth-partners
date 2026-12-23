import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={!isDark}
      className={`min-w-[44px] min-h-[44px] rounded-full border border-rgp-line bg-rgp-card text-rgp-primary hover:border-rgp-line-strong hover:bg-rgp-card-hover inline-flex items-center justify-center shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rgp-focus cursor-pointer ${className}`}
    >
      {isDark ? (
        <Sun className="w-[19px] h-[19px] text-[#CCFF00]" aria-hidden="true" />
      ) : (
        <Moon className="w-[19px] h-[19px] text-[#0F172A]" aria-hidden="true" />
      )}
    </button>
  );
}
