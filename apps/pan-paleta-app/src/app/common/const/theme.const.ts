export const THEME_MODE = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export const THEME_PALETTE = ['azure', 'cyan', 'magenta', 'spring', 'violet'];

export type ThemeModeType = (typeof THEME_MODE)[keyof typeof THEME_MODE];
