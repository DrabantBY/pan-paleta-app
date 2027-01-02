import type { Package } from '../types';

export const PALLET_TYPE = {
  EUR: 'EUR',
  FIN: 'FIN',
  USA: 'USA',
  OWN: 'OWN',
} as const;

export type PalletType = (typeof PALLET_TYPE)[keyof typeof PALLET_TYPE];

export const PALLET_PARAMS: Record<PalletType, Package.Params> = {
  [PALLET_TYPE.EUR]: {
    length: 120,
    width: 80,
    height: 14.5,
    weight: 20,
    volume: (120 * 80 * 14.5) / 1000000,
    amount: 1,
  },

  [PALLET_TYPE.FIN]: {
    length: 120,
    width: 100,
    height: 14.5,
    weight: 25,
    volume: (120 * 100 * 14.5) / 1000000,
    amount: 1,
  },

  [PALLET_TYPE.USA]: {
    length: 120,
    width: 120,
    height: 14.5,
    weight: 20,
    volume: (120 * 120 * 14.5) / 1000000,
    amount: 1,
  },

  [PALLET_TYPE.OWN]: {
    length: 0,
    width: 0,
    height: 0,
    weight: 0,
    volume: 0,
    amount: 1,
  },
};
