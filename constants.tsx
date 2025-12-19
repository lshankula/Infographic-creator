
import { InfographicStyle, Theme } from './types';

export const THEMES: Record<InfographicStyle, Theme> = {
  [InfographicStyle.MODERN]: {
    name: InfographicStyle.MODERN,
    primary: '#3b82f6',
    secondary: '#1d4ed8',
    accent: '#f59e0b',
    bg: '#ffffff',
    text: '#1e293b',
    font: 'Inter, sans-serif'
  },
  [InfographicStyle.CORPORATE]: {
    name: InfographicStyle.CORPORATE,
    primary: '#0f172a',
    secondary: '#334155',
    accent: '#64748b',
    bg: '#f8fafc',
    text: '#0f172a',
    font: 'Inter, sans-serif'
  },
  [InfographicStyle.PLAYFUL]: {
    name: InfographicStyle.PLAYFUL,
    primary: '#ec4899',
    secondary: '#8b5cf6',
    accent: '#10b981',
    bg: '#fff7ed',
    text: '#431407',
    font: 'Inter, sans-serif'
  },
  [InfographicStyle.TECH]: {
    name: InfographicStyle.TECH,
    primary: '#10b981',
    secondary: '#064e3b',
    accent: '#fbbf24',
    bg: '#020617',
    text: '#f1f5f9',
    font: 'JetBrains Mono, monospace'
  },
  [InfographicStyle.MINIMAL]: {
    name: InfographicStyle.MINIMAL,
    primary: '#000000',
    secondary: '#404040',
    accent: '#737373',
    bg: '#ffffff',
    text: '#171717',
    font: 'Playfair Display, serif'
  },
  // Add missing VINTAGE style
  [InfographicStyle.VINTAGE]: {
    name: InfographicStyle.VINTAGE,
    primary: '#78350f',
    secondary: '#92400e',
    accent: '#d97706',
    bg: '#fef3c7',
    text: '#451a03',
    font: 'Georgia, serif'
  },
  // Add missing ILLUSTRATIVE style
  [InfographicStyle.ILLUSTRATIVE]: {
    name: InfographicStyle.ILLUSTRATIVE,
    primary: '#6366f1',
    secondary: '#4f46e5',
    accent: '#ec4899',
    bg: '#f5f3ff',
    text: '#1e1b4b',
    font: 'Inter, sans-serif'
  }
};
