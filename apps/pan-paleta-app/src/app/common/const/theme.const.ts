export const THEME_MODE = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export const THEME_COLOR = ['azure', 'cyan', 'magenta'];

export type ThemeModeType = (typeof THEME_MODE)[keyof typeof THEME_MODE];
