export const INPUT_FIELD_MODE = {
  DECIMAL: 'decimal',
  EMAIL: 'email',
  NONE: 'none',
  SEARCH: 'search',
  TEL: 'tel',
  TEXT: 'text',
  URL: 'url',
} as const;

export type InputFieldMode = (typeof INPUT_FIELD_MODE)[keyof typeof INPUT_FIELD_MODE];
