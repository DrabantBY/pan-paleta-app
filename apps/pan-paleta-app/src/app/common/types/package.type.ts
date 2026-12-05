import type { PalletType } from '../const';

export namespace Package {
  export interface Params {
    length: number;
    height: number;
    width: number;
    weight: number;
    amount: number;
    volume: number;
  }

  export interface FormData {
    name: string;
    description: string;
    boxes: BoxData[];
    pallet: PalletData;
  }

  export interface BoxData {
    name: string;
    description: string;
    color: string;
    params: Params;
  }

  export interface PalletData {
    type: PalletType;
    cargoHeight: number;
    params: Params;
  }
}
