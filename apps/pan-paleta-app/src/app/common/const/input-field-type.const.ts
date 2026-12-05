export const INPUT_FIELD_TYPE = {
  TEXT: 'text',
  PASSWORD: 'password',
  EMAIL: 'email',
  TEL: 'tel',
  URL: 'url',
  SEARCH: 'search',
} as const;

export type InputFieldType = (typeof INPUT_FIELD_TYPE)[keyof typeof INPUT_FIELD_TYPE];
