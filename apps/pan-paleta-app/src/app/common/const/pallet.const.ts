import type { InstanceOptions, Package } from '../types';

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

export const PALLET_INITIAL_VALUE: Package.PalletData = {
  type: PALLET_TYPE.EUR,
  cargoHeight: 0,
  params: PALLET_PARAMS[PALLET_TYPE.EUR],
};

export const PALLET_SHAPE: Partial<Record<PalletType, InstanceOptions[]>> = {
  [PALLET_TYPE.EUR]: [
    { position: [0, -1, 0], scale: [14.5, 2, 120] },
    { position: [32.75, -1, 0], scale: [14.5, 2, 120] },
    { position: [-32.75, -1, 0], scale: [14.5, 2, 120] },
    { position: [16.375, -1, 0], scale: [10, 2, 120] },
    { position: [-16.375, -1, 0], scale: [10, 2, 120] },
    { position: [0, -3, 0], scale: [80, 2, 14.5] },
    { position: [0, -3, 52.75], scale: [80, 2, 14.5] },
    { position: [0, -3, -52.75], scale: [80, 2, 14.5] },
    { position: [0, -8.25, 0], scale: [14.5, 8.5, 14.5] },
    { position: [0, -8.25, 52.75], scale: [14.5, 8.5, 14.5] },
    { position: [0, -8.25, -52.75], scale: [14.5, 8.5, 14.5] },
    { position: [35, -8.25, 0], scale: [10, 8.5, 14.5] },
    { position: [35, -8.25, 52.75], scale: [10, 8.5, 14.5] },
    { position: [35, -8.25, -52.75], scale: [10, 8.5, 14.5] },
    { position: [-35, -8.25, 0], scale: [10, 8.5, 14.5] },
    { position: [-35, -8.25, 52.75], scale: [10, 8.5, 14.5] },
    { position: [-35, -8.25, -52.75], scale: [10, 8.5, 14.5] },
    { position: [0, -13.5, 0], scale: [14.5, 2, 120] },
    { position: [-35, -13.5, 0], scale: [10, 2, 120] },
    { position: [35, -13.5, 0], scale: [10, 2, 120] },
  ],

  [PALLET_TYPE.FIN]: [
    { position: [0, -1, 0], scale: [14.5, 2, 120] },
    { position: [42.75, -1, 0], scale: [14.5, 2, 120] },
    { position: [-42.75, -1, 0], scale: [14.5, 2, 120] },
    { position: [27.75, -1, 0], scale: [10, 2, 120] },
    { position: [-27.75, -1, 0], scale: [10, 2, 120] },
    { position: [15, -1, 0], scale: [10, 2, 120] },
    { position: [-15, -1, 0], scale: [10, 2, 120] },
    { position: [0, -3.25, 0], scale: [100, 2.5, 14.5] },
    { position: [0, -3.25, 52.75], scale: [100, 2.5, 14.5] },
    { position: [0, -3.25, -52.75], scale: [100, 2.5, 14.5] },
    { position: [-42.75, -8.5, -52.75], scale: [14.5, 8, 14.5] },
    { position: [-42.75, -8.5, 0], scale: [14.5, 8, 14.5] },
    { position: [-42.75, -8.5, 52.75], scale: [14.5, 8, 14.5] },
    { position: [42.75, -8.5, -52.75], scale: [14.5, 8, 14.5] },
    { position: [42.75, -8.5, 0], scale: [14.5, 8, 14.5] },
    { position: [42.75, -8.5, 52.75], scale: [14.5, 8, 14.5] },
    { position: [0, -8.5, -52.75], scale: [14.5, 8, 14.5] },
    { position: [0, -8.5, 0], scale: [14.5, 8, 14.5] },
    { position: [0, -8.5, 52.75], scale: [14.5, 8, 14.5] },
    { position: [0, -13.5, 0], scale: [14.5, 2, 120] },
    { position: [42.75, -13.5, 0], scale: [14.5, 2, 120] },
    { position: [-42.75, -13.5, 0], scale: [14.5, 2, 120] },
  ],

  [PALLET_TYPE.USA]: [
    { position: [55, -1, 0], scale: [10, 2, 120] },
    { position: [41.25, -1, 0], scale: [10, 2, 120] },
    { position: [27.5, -1, 0], scale: [10, 2, 120] },
    { position: [13.75, -1, 0], scale: [10, 2, 120] },
    { position: [0, -1, 0], scale: [10, 2, 120] },
    { position: [-13.75, -1, 0], scale: [10, 2, 120] },
    { position: [-27.5, -1, 0], scale: [10, 2, 120] },
    { position: [-41.25, -1, 0], scale: [10, 2, 120] },
    { position: [-55, -1, 0], scale: [10, 2, 120] },
    { position: [0, -3, 55], scale: [120, 2, 10] },
    { position: [0, -3, 0], scale: [120, 2, 10] },
    { position: [0, -3, -55], scale: [120, 2, 10] },
    { position: [0, -8.25, 0], scale: [10, 8.5, 10] },
    { position: [0, -8.25, 55], scale: [10, 8.5, 10] },
    { position: [0, -8.25, -55], scale: [10, 8.5, 10] },
    { position: [55, -8.25, 0], scale: [10, 8.5, 10] },
    { position: [55, -8.25, 55], scale: [10, 8.5, 10] },
    { position: [55, -8.25, -55], scale: [10, 8.5, 10] },
    { position: [-55, -8.25, 0], scale: [10, 8.5, 10] },
    { position: [-55, -8.25, 55], scale: [10, 8.5, 10] },
    { position: [-55, -8.25, -55], scale: [10, 8.5, 10] },
    { position: [0, -13.5, 0], scale: [10, 2, 120] },
    { position: [-55, -13.5, 0], scale: [10, 2, 120] },
    { position: [55, -13.5, 0], scale: [10, 2, 120] },
  ],
};
