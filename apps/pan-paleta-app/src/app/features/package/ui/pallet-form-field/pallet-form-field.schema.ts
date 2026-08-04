import { PALLET_SIZE, PALLET_TYPE } from '../../const';
import type { Package } from '../../types';

export const palletFormFieldInitialValue: Package.Pallet = {
  ...PALLET_SIZE[PALLET_TYPE.EUR],
  type: PALLET_TYPE.EUR,
  amount: 1,
};

export const palletFormFieldSchema = {};
