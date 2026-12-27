export const LANGS = {
  EN: 'en',
  PL: 'pl',
  DE: 'de',
  FR: 'fr',
  UK: 'uk',
  BE: 'be',
  RU: 'ru',
  ES: 'es',
  IT: 'it',
} as const;

export type LangsType = (typeof LANGS)[keyof typeof LANGS];
