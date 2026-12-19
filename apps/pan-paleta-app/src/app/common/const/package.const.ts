import type { Package } from '../types';
import { randomHexColor } from '../utils';
import { PALLET_INITIAL_VALUE } from './pallet.const';

export const PARAMS_INITIAL_VALUE: Package.Params = {
  length: 0,
  height: 0,
  width: 0,
  weight: 0,
  volume: 0,
  amount: 0,
};

export const BOX_INITIAL_VALUE: Package.BoxData = {
  name: '',
  description: '',
  color: randomHexColor(),
  params: PARAMS_INITIAL_VALUE,
};

export const PACKAGE_INITIAL_VALUE: Package.FormData = {
  name: '',
  description: '',
  boxes: [{ ...BOX_INITIAL_VALUE }],
  pallet: PALLET_INITIAL_VALUE,
  mono: false,
};
