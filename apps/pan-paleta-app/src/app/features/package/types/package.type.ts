import type { PalletType } from '../const';

export namespace Package {
  export interface Params {
    length: number;
    height: number;
    width: number;
    weight: number;
    amount: number;
  }

  export interface FormData {
    name: string;
    description: string;
    boxes: Box[];
    pallet: Pallet;
  }

  export interface Box extends Params {
    name: string;
    description: string;
    color: string;
  }

  export interface Pallet extends Params {
    type: PalletType;
  }
}
