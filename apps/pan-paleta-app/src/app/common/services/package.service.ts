import { Service, signal } from '@angular/core';
import type { Package, Pallet } from '../types';

export interface SpreadBox extends Package.Params {
  name: string;
  description: string;
  color: string;
}

interface Candidate {
  spaceIndex: number;
  orientation: Pallet.Orientation;
  score: [number, number, number, number, number, number];
}

export interface Result {
  // container: {
  //   width: number;
  //   height: number;
  //   length: number;
  // };
  pallet: Package.PalletData;
  placed: Pallet.Placement[];
  unplaced: SpreadBox[];

  // statistics: {
  //   total: number;
  //   placed: number;
  //   unplaced: number;
  //   usedVolume: number;
  //   totalVolume: number;
  //   utilization: number;
  //   usedHeight: number;
  // };
}

@Service()
export class PackageService {
  private readonly state = signal<Result | null>(null);

  readonly palletState = this.state.asReadonly();

  setPalletState(data: Package.FormData) {
    this.state.set(this.calculate(data));
  }

  private calculate({ pallet, boxes }: Package.FormData): Result {
    boxes.sort((a, b) =>
      b.params.volume === a.params.volume
        ? Math.max(b.params.height, b.params.width, b.params.length) -
          Math.max(a.params.height, a.params.width, a.params.length)
        : b.params.volume - a.params.volume,
    );

    const boxList = this.spreadBoxes(boxes);

    let freeSpaces: Pallet.Space[] = [
      {
        x: 0,
        y: 0,
        z: 0,
        w: pallet.params.width,
        h: pallet.cargoHeight,
        l: pallet.params.length,
      },
    ];

    const placed: Pallet.Placement[] = [];
    const unplaced: SpreadBox[] = [];

    let usedHeight = 0;

    for (let i = 0; i < boxList.length; i++) {
      const box = boxList[i];

      const candidate = this.putBox(box, freeSpaces);

      if (!candidate) {
        unplaced.push(box);
        continue;
      }

      const space = freeSpaces[candidate.spaceIndex];
      const { orientation } = candidate;

      const placement: Pallet.Placement = {
        id: placed.length,
        name: box.name,
        description: box.description,
        color: box.color,

        x: space.x,
        y: space.y,
        z: space.z,
        w: orientation.w,
        h: orientation.h,
        l: orientation.l,

        weight: box.weight,
        volume: orientation.w * orientation.h * orientation.l,

        originalWidth: box.width,
        originalHeight: box.height,
        originalLength: box.length,
      };

      placed.push(placement);

      usedHeight = Math.max(usedHeight, placement.y + placement.h);

      freeSpaces = this.splitSpaces(freeSpaces, placement);
      this.pruneSpaces(freeSpaces);
    }

    //     const totalVolume = boxList.reduce((sum, box) => sum + box.volume, 0);
    //
    //     const usedVolume = placed.reduce((sum, box) => sum + box.volume, 0);

    return {
      // container: {
      //   width: pallet.params.width,
      //   height: pallet.cargoHeight,
      //   length: pallet.params.length,
      // },
      pallet,
      placed,
      unplaced,

      //   statistics: {
      //     total: boxList.length,
      //     placed: placed.length,
      //     unplaced: unplaced.length,
      //     usedVolume,
      //     totalVolume,
      //     utilization:
      //       pallet.params.width * pallet.params.length * pallet.cargoHeight > 0
      //         ? usedVolume / (pallet.params.width * pallet.params.length * pallet.cargoHeight)
      //         : 0,
      //     usedHeight,
      //   },
    };
  }

  private putBox(box: SpreadBox, spaces: Pallet.Space[]): Candidate | null {
    const orientations = this.turnBox(box);

    let best: Candidate | null = null;

    for (let i = 0; i < spaces.length; i++) {
      const space = spaces[i];

      for (const orientation of orientations) {
        if (orientation.w > space.w || orientation.h > space.h || orientation.l > space.l) {
          continue;
        }

        const remaining = [
          space.w - orientation.w,
          space.h - orientation.h,
          space.l - orientation.l,
        ].sort((a, b) => a - b);

        const wastedVolume =
          space.w * space.h * space.l - orientation.w * orientation.h * orientation.l;

        const score: Candidate['score'] = [
          remaining[0],
          remaining[1],
          remaining[2],
          wastedVolume,
          space.y,
          space.z,
        ];

        if (!best || this.compareScores(score, best.score) < 0) {
          best = {
            spaceIndex: i,
            orientation,
            score,
          };
        }
      }
    }

    return best;
  }

  private turnBox({ width, height, length }: SpreadBox): Pallet.Orientation[] {
    const options: Pallet.Orientation[] = [
      { w: width, h: height, l: length },
      { w: width, h: length, l: height },
      { w: height, h: width, l: length },
      { w: height, h: length, l: width },
      { w: length, h: width, l: height },
      { w: length, h: height, l: width },
    ];

    const existingOptions: Set<string> = new Set<string>();

    const possibleOptions: Pallet.Orientation[] = [];

    for (const option of options) {
      const key = `${option.w}:${option.h}:${option.l}`;

      if (!existingOptions.has(key)) {
        existingOptions.add(key);
        possibleOptions.push(option);
      }
    }

    return possibleOptions;
  }

  private spreadBoxes(boxes: Package.BoxData[]): SpreadBox[] {
    return boxes.reduce<SpreadBox[]>((acc, { params, ...other }) => {
      for (let i = 0; i < params.amount; i++) {
        acc.push({ ...other, ...params, amount: 1 });
      }
      return acc;
    }, []);
  }

  private compareScores(a: number[], b: number[]): number {
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return a[i] - b[i];
    }
    return 0;
  }

  private splitSpaces(spaces: Pallet.Space[], place: Pallet.Space): Pallet.Space[] {
    const nextSpaces: Pallet.Space[] = [];

    const placeTop = place.y + place.h;
    const placeBack = place.z + place.l;
    const placeRight = place.x + place.w;

    for (const space of spaces) {
      const spaceTop = space.y + space.h;
      const spaceBack = space.z + space.l;
      const spaceRight = space.x + space.w;

      const intersects =
        placeTop > space.y &&
        placeBack > space.z &&
        placeRight > space.x &&
        place.y < spaceTop &&
        place.z < spaceBack &&
        place.x < spaceRight;

      if (!intersects) {
        nextSpaces.push(space);
        continue;
      }

      // Left
      if (place.x > space.x) {
        nextSpaces.push({
          ...space,
          w: place.x - space.x,
        });
      }

      // Right
      if (placeRight < spaceRight) {
        nextSpaces.push({
          ...space,
          x: placeRight,
          w: spaceRight - placeRight,
        });
      }

      // Bottom
      if (place.y > space.y) {
        nextSpaces.push({
          ...space,
          h: place.y - space.y,
        });
      }

      // Top
      if (placeTop < spaceTop) {
        nextSpaces.push({
          ...space,
          y: placeTop,
          h: spaceTop - placeTop,
        });
      }

      // Front
      if (place.z > space.z) {
        nextSpaces.push({
          ...space,
          l: place.z - space.z,
        });
      }

      // Back
      if (placeBack < spaceBack) {
        nextSpaces.push({
          ...space,
          z: placeBack,
          l: spaceBack - placeBack,
        });
      }
    }

    return nextSpaces.filter((space) => space.w > 0 && space.h > 0 && space.l > 0);
  }

  private pruneSpaces(spaces: Pallet.Space[]): void {
    for (let i = spaces.length - 1; i >= 0; i--) {
      const a = spaces[i];

      for (let j = 0; j < spaces.length; j++) {
        if (i === j) {
          continue;
        }

        const b = spaces[j];

        const contained =
          a.x >= b.x &&
          a.y >= b.y &&
          a.z >= b.z &&
          a.x + a.w <= b.x + b.w &&
          a.y + a.h <= b.y + b.h &&
          a.z + a.l <= b.z + b.l;

        if (contained) {
          spaces.splice(i, 1);
          break;
        }
      }
    }
  }
}
