import { PALLET_PARAMS, PALLET_TYPE } from '@app/common/const';
import type { Package } from '@app/common/types';
import { randomHexColor } from '@app/common/utils';

export const PARAMS_INITIAL_VALUE: Package.Params = {
  length: 0,
  height: 0,
  width: 0,
  weight: 0,
  volume: 0,
  amount: 0,
};

export const PALLET_INITIAL_VALUE: Package.PalletData = {
  type: PALLET_TYPE.EUR,
  cargoHeight: 0,
  params: PALLET_PARAMS[PALLET_TYPE.EUR],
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
