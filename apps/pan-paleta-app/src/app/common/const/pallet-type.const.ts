import type { NgtsRoundedBoxOptions } from 'angular-three-soba/abstractions';

export const PALLET_TYPE = {
  EUR: 'EUR',
  FIN: 'FIN',
  USA: 'USA',
  OWN: 'OWN',
} as const;

export type PalletType = (typeof PALLET_TYPE)[keyof typeof PALLET_TYPE];

export const PALLET_SHAPE: Partial<Record<PalletType, Partial<NgtsRoundedBoxOptions>[]>> = {
  [PALLET_TYPE.EUR]: [
    {
      width: 14.5,
      height: 2,
      depth: 120,
      position: [0, -1, 0],
    },

    {
      width: 14.5,
      height: 2,
      depth: 120,
      position: [32.75, -1, 0],
    },

    {
      width: 14.5,
      height: 2,
      depth: 120,
      position: [-32.75, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [16.375, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [-16.375, -1, 0],
    },

    {
      width: 80,
      height: 2,
      depth: 14.5,
      position: [0, -3, 0],
    },

    {
      width: 80,
      height: 2,
      depth: 14.5,
      position: [0, -3, 52.75],
    },

    {
      width: 80,
      height: 2,
      depth: 14.5,
      position: [0, -3, -52.75],
    },

    {
      width: 14.5,
      height: 8.5,
      depth: 14.5,
      position: [0, -8.25, 0],
    },

    {
      width: 14.5,
      height: 8.5,
      depth: 14.5,
      position: [0, -8.25, 52.75],
    },

    {
      width: 14.5,
      height: 8.5,
      depth: 14.5,
      position: [0, -8.25, -52.75],
    },

    {
      width: 10,
      height: 8.5,
      depth: 14.5,
      position: [35, -8.25, 0],
    },

    {
      width: 10,
      height: 8.5,
      depth: 14.5,
      position: [35, -8.25, 52.75],
    },

    {
      width: 10,
      height: 8.5,
      depth: 14.5,
      position: [35, -8.25, -52.75],
    },

    {
      width: 10,
      height: 8.5,
      depth: 14.5,
      position: [-35, -8.25, 0],
    },

    {
      width: 10,
      height: 8.5,
      depth: 14.5,
      position: [-35, -8.25, 52.75],
    },

    {
      width: 10,
      height: 8.5,
      depth: 14.5,
      position: [-35, -8.25, -52.75],
    },

    {
      width: 14.5,
      height: 2,
      depth: 120,
      position: [0, -13.5, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [-35, -13.5, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [35, -13.5, 0],
    },
  ],

  [PALLET_TYPE.FIN]: [
    {
      width: 14.5,
      height: 2,
      depth: 120,
      position: [0, -1, 0],
    },

    {
      width: 14.5,
      height: 2,
      depth: 120,
      position: [42.75, -1, 0],
    },

    {
      width: 14.5,
      height: 2,
      depth: 120,
      position: [-42.75, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [27.75, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [-27.75, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [15, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [-15, -1, 0],
    },

    {
      width: 100,
      height: 2.5,
      depth: 14.5,
      position: [0, -3.25, 0],
    },

    {
      width: 100,
      height: 2.5,
      depth: 14.5,
      position: [0, -3.25, 52.75],
    },

    {
      width: 100,
      height: 2.5,
      depth: 14.5,
      position: [0, -3.25, -52.75],
    },

    {
      width: 14.5,
      height: 8,
      depth: 14.5,
      position: [-42.75, -8.5, -52.75],
    },

    {
      width: 14.5,
      height: 8,
      depth: 14.5,
      position: [-42.75, -8.5, 0],
    },

    {
      width: 14.5,
      height: 8,
      depth: 14.5,
      position: [-42.75, -8.5, 52.75],
    },

    {
      width: 14.5,
      height: 8,
      depth: 14.5,
      position: [42.75, -8.5, -52.75],
    },

    {
      width: 14.5,
      height: 8,
      depth: 14.5,
      position: [42.75, -8.5, 0],
    },

    {
      width: 14.5,
      height: 8,
      depth: 14.5,
      position: [42.75, -8.5, 52.75],
    },

    {
      width: 14.5,
      height: 8,
      depth: 14.5,
      position: [0, -8.5, -52.75],
    },

    {
      width: 14.5,
      height: 8,
      depth: 14.5,
      position: [0, -8.5, 0],
    },

    {
      width: 14.5,
      height: 8,
      depth: 14.5,
      position: [0, -8.5, 52.75],
    },

    {
      width: 14.5,
      height: 2,
      depth: 120,
      position: [0, -13.5, 0],
    },

    {
      width: 14.5,
      height: 2,
      depth: 120,
      position: [42.75, -13.5, 0],
    },

    {
      width: 14.5,
      height: 2,
      depth: 120,
      position: [-42.75, -13.5, 0],
    },
  ],

  [PALLET_TYPE.USA]: [
    {
      width: 10,
      height: 2,
      depth: 120,
      position: [55, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [41.25, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [27.5, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [13.75, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [0, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [-13.75, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [-27.5, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [-41.25, -1, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [-55, -1, 0],
    },

    {
      width: 120,
      height: 2,
      depth: 10,
      position: [0, -3, 55],
    },

    {
      width: 120,
      height: 2,
      depth: 10,
      position: [0, -3, 0],
    },

    {
      width: 120,
      height: 2,
      depth: 10,
      position: [0, -3, -55],
    },

    {
      width: 10,
      height: 8.5,
      depth: 10,
      position: [0, -8.25, 0],
    },

    {
      width: 10,
      height: 8.5,
      depth: 10,
      position: [0, -8.25, 55],
    },

    {
      width: 10,
      height: 8.5,
      depth: 10,
      position: [0, -8.25, -55],
    },

    {
      width: 10,
      height: 8.5,
      depth: 10,
      position: [55, -8.25, 0],
    },
    {
      width: 10,
      height: 8.5,
      depth: 10,
      position: [55, -8.25, 55],
    },

    {
      width: 10,
      height: 8.5,
      depth: 10,
      position: [55, -8.25, -55],
    },

    {
      width: 10,
      height: 8.5,
      depth: 10,
      position: [-55, -8.25, 0],
    },

    {
      width: 10,
      height: 8.5,
      depth: 10,
      position: [-55, -8.25, 55],
    },

    {
      width: 10,
      height: 8.5,
      depth: 10,
      position: [-55, -8.25, -55],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [0, -13.5, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [-55, -13.5, 0],
    },

    {
      width: 10,
      height: 2,
      depth: 120,
      position: [55, -13.5, 0],
    },
  ],
};
