export namespace Pallet {
  export interface Orientation {
    w: number;
    h: number;
    l: number;
  }

  export interface Space extends Orientation {
    x: number;
    y: number;
    z: number;
  }

  export interface Placement extends Space {
    id: number;
    name: string;
    description: string;
    color: string;
    weight: number;
    volume: number;

    // Original dimensions
    originalWidth: number;
    originalHeight: number;
    originalLength: number;
  }
}
