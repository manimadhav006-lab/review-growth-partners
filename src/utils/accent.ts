import type { ThemeMode } from '../context/ThemeContext';

const LIGHT_TEXT_MAP: Record<string, string> = {
  '#CCFF00': '#1D4ED8', // royal blue (no neon lime in light mode, >6.5:1 on white)
  '#ccff00': '#1D4ED8',
  '#22D3EE': '#0369A1', // deep cyan-blue (contrast > 5.5:1 on white)
  '#22d3ee': '#0369A1',
  '#14B8A6': '#0F766E', // deep teal (contrast > 5.1:1 on white)
  '#14b8a6': '#0F766E',
  '#3B82F6': '#1D4ED8', // deep royal blue
  '#3b82f6': '#1D4ED8',
  '#2563EB': '#2563EB',
  '#2563eb': '#2563EB',
  '#7C3AED': '#0F766E', // teal in light mode (no purple in light mode)
  '#7c3aed': '#0F766E',
  '#A78BFA': '#0F766E',
  '#a78bfa': '#0F766E',
  '#F59E0B': '#0369A1',
  '#f59e0b': '#0369A1',
};

/**
 * Returns a WCAG AA contrast-safe text color derived from a brand accent hex
 * without altering decorative fills, borders, or 3D materials.
 */
export function getAccentTextColor(hex: string, theme: ThemeMode): string {
  if (theme === 'dark') return hex;
  return LIGHT_TEXT_MAP[hex] || hex;
}
