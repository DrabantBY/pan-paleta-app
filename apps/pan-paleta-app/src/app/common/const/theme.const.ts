export const THEME_MODE = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export const THEME_COLOR = [
  'azure-blue',
  'cyan-orange',
  'magenta-violet',
  'spring-chartreuse',
  'violet-azure',
  'chartreuse-green',
];

export type ThemeModeType = (typeof THEME_MODE)[keyof typeof THEME_MODE];
