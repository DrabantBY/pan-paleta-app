export const PALLET_TYPE = {
  EUR: 'EUR',
  FIN: 'FIN',
  USA: 'USA',
  OWN: 'OWN',
} as const;

export type PalletType = (typeof PALLET_TYPE)[keyof typeof PALLET_TYPE];
