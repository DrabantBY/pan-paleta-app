import { Service, signal } from '@angular/core';
import type { Package } from '../types';

interface Source {
  box: Package.BoxData;
  count: number;
  used: number;
}

interface Stock {
  sources: Source[];
  count: number;
  volume: number;
  turns: Package.BoxOrientation[];
}

interface Grid extends Package.Space {
  group: number;
  nx: number;
  ny: number;
  nz: number;
}

interface Plan {
  grids: Grid[];
  remaining: number[];
  count: number;
  height: number;
}

interface Start {
  group: number;
  turn: Package.BoxOrientation;
  area: number;
  lengthUsed: number;
}

@Service()
export class PackageService {
  private readonly state = signal<Package.Result | null>(null);
  readonly palletState = this.state.asReadonly();

  setPalletState(data: Package.FormData): void {
    this.state.set(this.calculate(data));
  }

  private calculate({ pallet, boxes }: Package.FormData): Package.Result {
    const swap = pallet.params.width > pallet.params.length;
    const floor: Package.Space = {
      x: 0,
      y: 0,
      z: 0,
      w: Math.min(pallet.params.width, pallet.params.length),
      l: Math.max(pallet.params.width, pallet.params.length),
      h: pallet.cargoHeight,
    };
    const groups = new Map<string, Stock>();
    const sources: Source[] = [];

    for (const box of boxes) {
      const { amount, width, height, length, volume } = box.params;
      const source: Source = { box, count: amount, used: 0 };
      sources.push(source);
      const key = [width, height, length].sort((a, b) => a - b).join('-');
      const item = groups.getOrInsertComputed(key, () => ({
        sources: [],
        count: 0,
        volume,
        turns: this.rotateBox(box.params, floor),
      }));
      item.sources.push(source);
      item.count += amount;
    }

    const stock = [...groups.values()];
    const plan = this.planLoad(floor, stock);
    const result: Package.Result = { pallet, placed: [], unplaced: [] };
    const sourceIndex = stock.map(() => 0);
    for (const grid of plan.grids) {
      const item = stock[grid.group];
      for (let iy = 0; iy < grid.ny; iy++) {
        for (let iz = 0; iz < grid.nz; iz++) {
          for (let ix = 0; ix < grid.nx; ix++) {
            const source = item.sources[sourceIndex[grid.group]];
            const x = grid.x + ix * grid.w;
            const z = grid.z + iz * grid.l;
            result.placed.push({
              ...source.box,
              x: swap ? z : x,
              y: grid.y + iy * grid.h,
              z: swap ? x : z,
              w: swap ? grid.l : grid.w,
              h: grid.h,
              l: swap ? grid.w : grid.l,
            });
            if (++source.used === source.count) sourceIndex[grid.group]++;
          }
        }
      }
    }
    for (const { box, count, used } of sources) {
      for (let n = used; n < count; n++) {
        result.unplaced.push({
          ...box,
          params: { ...box.params, amount: 1 },
        });
      }
    }
    return result;
  }

  private rotateBox(
    { width, length, height }: Package.Params,
    floor: Package.Space,
  ): Package.BoxOrientation[] {
    return [
      { w: length, l: width, h: height },
      { w: length, l: height, h: width },
      { w: width, l: length, h: height },
      { w: width, l: height, h: length },
      { w: height, l: length, h: width },
      { w: height, l: width, h: length },
    ].reduce<Package.BoxOrientation[]>((acc, { w, l, h }) => {
      if (
        !acc.some(
          (boxOrientation) =>
            boxOrientation.w === w && boxOrientation.l === l && boxOrientation.h === h,
        ) &&
        this.fits(floor.w, w) >= 1 &&
        this.fits(floor.l, l) >= 1 &&
        this.fits(floor.h, h) >= 1
      )
        acc.push({ w, l, h });
      return acc;
    }, []);
  }

  private addGrid(plan: Plan, grid: Grid): void {
    const unit = grid.nx * grid.ny * grid.nz;
    plan.grids.push(grid);
    plan.remaining[grid.group] -= unit;
    plan.count += unit;
    plan.height = Math.max(plan.height, grid.y + grid.ny * grid.h);
  }

  private pack(floor: Package.Space, stock: Stock[], start?: Start): Plan {
    const spaces = [floor];
    const plan: Plan = {
      grids: [],
      count: 0,
      height: 0,
      remaining: stock.map(({ count }) => count),
    };
    while (spaces.length > 0) {
      spaces.sort((a, b) => b.y - a.y || a.w * a.l - b.w * b.l);
      const space = spaces[spaces.length - 1];
      spaces.pop();
      const first = plan.grids.length === 0 ? start : undefined;
      const group = plan.remaining.findIndex((n, i) => n > 0 && stock[i].turns.length > 0);
      if (group < 0) break;
      if (
        !first &&
        !plan.remaining.some((n, i) => i > group && n > 0 && stock[i].turns.length > 0)
      ) {
        const layer = this.finalLayer(space, stock[group], group, plan.remaining[group]);
        if (layer) {
          for (const grid of layer) this.addGrid(plan, grid);
          break;
        }
      }
      const grid = this.chooseGrid(space, stock, plan.remaining, first);
      if (!grid) continue;
      this.addGrid(plan, grid);
      spaces.push(...this.splitSpace(space, grid));
    }
    return plan;
  }

  private planLoad(floor: Package.Space, stock: Stock[]): Plan {
    const { total, groups } = stock.reduce<{ total: number; groups: number[] }>(
      (acc, { turns, count }, index) => {
        acc.total += turns.length > 0 ? count : 0;
        if (turns.length > 0 && count > 0) acc.groups.push(index);
        return acc;
      },
      { total: 0, groups: [] },
    );

    groups.sort((a, b) => stock[b].volume - stock[a].volume);

    const starts: Start[] = [];

    for (const group of new Set([groups.at(0), groups.at(-1)])) {
      if (group === undefined) continue;
      const choices: Start[] = [];
      for (const turn of stock[group].turns) {
        const nx = this.fits(floor.w, turn.w);
        const nz = this.fits(floor.l, turn.l);
        if (!nx || !nz || !this.fits(floor.h, turn.h)) continue;
        choices.push({ group, turn, area: nx * turn.w * nz * turn.l, lengthUsed: nz * turn.l });
      }
      choices.sort((a, b) => b.area - a.area || b.lengthUsed - a.lengthUsed);
      starts.push(...choices);
    }

    let best: Plan | undefined;

    for (const start of [...starts, undefined]) {
      const plan = this.pack(floor, stock, start);

      if (
        !best ||
        plan.count > best.count ||
        (plan.count === best.count && plan.height < best.height)
      )
        best = plan;

      if (best.count === total) break;
    }

    return best as Plan;
  }

  private splitSpace(space: Package.Space, grid: Grid): Package.Space[] {
    const w = grid.nx * grid.w;
    const h = grid.ny * grid.h;
    const l = grid.nz * grid.l;
    const dw = space.w - w;
    const dl = space.l - l;
    const fullSideX = dw * space.l >= dl * space.w;
    return [
      { ...space, y: space.y + h, w, h: space.h - h, l },
      { ...space, x: space.x + w, w: dw, l: fullSideX ? space.l : l },
      { ...space, z: space.z + l, w: fullSideX ? w : space.w, l: dl },
    ].filter(({ w, l, h }) => w > 0 && l > 0 && h > 0);
  }

  private finalLayer(
    space: Package.Space,
    item: Stock,
    group: number,
    count: number,
  ): Grid[] | undefined {
    let bestHeight = Infinity;
    let bestCapacity = 0;
    let bestFirst = 0;
    let best: Grid[] | undefined;
    for (const t of item.turns) {
      if (!this.fits(space.h, t.h) || t.h > bestHeight) continue;
      const rows = Math.min(count, this.fits(space.l, t.l));
      if (!rows) continue;
      const maxCols = Math.min(this.fits(space.w, t.w), Math.ceil(count / rows));
      const rotatedRows = Math.min(count, this.fits(space.l, t.w));
      for (let cols = 1; cols <= maxCols; cols++) {
        const usedWidth = cols * t.w;
        const rotatedCols = Math.min(count, this.fits(Math.max(0, space.w - usedWidth), t.l));
        const first = cols * rows;
        const capacity = first + rotatedCols * rotatedRows;
        if (capacity < count) continue;
        if (
          t.h === bestHeight &&
          (capacity < bestCapacity || (capacity === bestCapacity && first <= bestFirst))
        )
          continue;

        const grids: Grid[] = [];

        const addRows = (x: number, w: number, l: number, n: number, perColumn: number): void => {
          if (!n) return;
          const nx = Math.floor(n / perColumn);
          const tail = n % perColumn;
          const base = { x, y: space.y, z: space.z, w, h: t.h, l, group, ny: 1 };
          if (nx) grids.push({ ...base, nx, nz: perColumn });
          if (tail) grids.push({ ...base, x: x + nx * w, nx: 1, nz: tail });
        };
        addRows(space.x, t.w, t.l, Math.min(count, first), rows);
        addRows(space.x + usedWidth, t.l, t.w, Math.max(0, count - first), rotatedRows);
        best = grids;
        bestHeight = t.h;
        bestCapacity = capacity;
        bestFirst = first;
      }
    }
    return best;
  }

  private chooseGrid(
    space: Package.Space,
    stock: Stock[],
    remaining: number[],
    start?: Start,
  ): Grid | undefined {
    let best: Grid | undefined;
    let bestVolume = 0;
    let bestHeight = Infinity;
    for (let group = 0; group < stock.length; group++) {
      const count = remaining[group];
      if (!count || (start && start.group !== group)) continue;
      for (const turn of start ? [start.turn] : stock[group].turns) {
        const cols = Math.min(count, this.fits(space.w, turn.w));
        const rows = Math.min(count, this.fits(space.l, turn.l));
        const levels = this.fits(space.h, turn.h);
        if (!cols || !rows || !levels) continue;
        for (const alongX of [true, false]) {
          const nx = alongX ? cols : Math.min(cols, Math.floor(count / rows));
          const nz = alongX ? Math.min(rows, Math.floor(count / cols)) : rows;
          const ny = Math.min(levels, Math.floor(count / (nx * nz)));
          const volume = nx * ny * nz * stock[group].volume;
          const height = ny * turn.h;
          if (volume > bestVolume || (volume === bestVolume && height < bestHeight)) {
            best = { x: space.x, y: space.y, z: space.z, ...turn, group, nx, ny, nz };
            bestVolume = volume;
            bestHeight = height;
          }
        }
      }
    }
    return best;
  }

  private fits(span: number, size: number): number {
    const ratio = span / size;
    return Math.floor(ratio + 4 * Number.EPSILON * ratio);
  }
}
