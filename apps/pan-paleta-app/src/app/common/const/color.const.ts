export const COLOR_MODE = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export const COLOR_THEME = ['azure', 'cyan', 'magenta'];

export type ColorModeType = (typeof COLOR_MODE)[keyof typeof COLOR_MODE];
