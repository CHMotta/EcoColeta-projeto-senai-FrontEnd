export type Theme = 'light' | 'dark';
export type ColorScheme = 'cyan' | 'purple';

export const THEME_KEY = 'ecocoleta-theme';
export const COLOR_SCHEME_KEY = 'ecocoleta-color-scheme';

export const themes = {
  light: 'light',
  dark: 'dark'
} as const;

export const colorSchemes = {
  cyan: 'cyan',
  purple: 'purple'
} as const;


