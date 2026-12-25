export const LANGS = {
  EN: 'en',
  PL: 'pl',
  UK: 'uk',
  RU: 'ru',
  BE: 'be',
  DE: 'de',
  FR: 'fr',
} as const;

export type LangsType = (typeof LANGS)[keyof typeof LANGS];
