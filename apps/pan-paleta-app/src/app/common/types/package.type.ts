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
    mono: boolean;
  }

  export interface PalletData {
    type: PalletType;
    cargoHeight: number;
    params: Params;
  }

  export interface BoxData {
    name: string;
    description: string;
    color: string;
    params: Params;
  }

  export interface BoxOrientation {
    w: number;
    h: number;
    l: number;
  }

  export interface Space extends BoxOrientation {
    x: number;
    y: number;
    z: number;
  }

  export interface BoxShape extends Space, BoxData {}

  export interface Result {
    pallet: PalletData;
    placed: BoxShape[];
    unplaced: BoxData[];
  }
}
