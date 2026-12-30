import { Service } from '@angular/core';
import { TOL } from '@app/common/const';
import type { Package } from '@app/common/types';

interface Source {
  box: Package.BoxData;
  remaining: number;
}

interface Stock {
  sources: Source[];
  count: number;
  volume: number;
  turns: Package.BoxOrientation[];
  sides: [number, number, number];
}

interface Grid extends Package.Space {
  group: number;
  nx: number;
  ny: number;
  nz: number;
}

interface Wheel extends Package.Space {
  group: number;
  count: number;
  columns: number;
  perLevel: number;
}

type Block = Grid | Wheel;
type WheelPriority = 'area' | 'capacity';
type PlaceBox = (x: number, y: number, z: number, w: number, l: number) => void;

interface Layout {
  blocks: Block[];
  count: number;
  height: number;
}

interface Plan extends Layout {
  active: Set<number>;
  remaining: number[];
}

interface Start {
  group: number;
  turn: Package.BoxOrientation;
}

interface Load {
  stock: Stock[];
  groups: number[];
  total: number;
  volume: number;
  minSide: number;
  minWheelSide: number;
  starts: Start[];
}

interface RowLayout {
  turn: Package.BoxOrientation;
  stripWidth: number;
  first: number;
  capacity: number;
}

interface Surface {
  x: number;
  z: number;
  right: number;
  back: number;
  y: number;
}

type PlacementChoice = Package.BoxOrientation & { group: number };
type LayerChoices = { turns: PlacementChoice[]; areas: Map<number, number> };
type SearchPass = { copies: number; layered: boolean; round: number; limit: number };
type SearchStep = { turn: PlacementChoice; anchor: Surface; ny: number };
type Layer = { base: number; turns: PlacementChoice[] };

@Service({ autoProvided: false })
export class MultiPackageService {
  calculate({ pallet, boxes }: Package.FormData): Package.Result {
    const floor = this.createFloor(pallet);
    const { stock, sources } = this.groupBoxes(boxes, floor);
    const { blocks } = this.planLoad(floor, stock);
    const swapAxes = pallet.params.width > pallet.params.length;
    const placed = this.expandBlocks(blocks, stock, swapAxes);
    return { pallet, placed, unplaced: this.collectUnplaced(sources) };
  }

  private createFloor({ params, cargoHeight }: Package.PalletData): Package.Space {
    const { width, length } = params;
    return {
      x: 0,
      y: 0,
      z: 0,
      w: Math.min(width, length),
      l: Math.max(width, length),
      h: cargoHeight,
    };
  }

  private groupBoxes(
    boxes: Package.BoxData[],
    floor: Package.Space,
  ): { stock: Stock[]; sources: Source[] } {
    const groups = new Map<string, Stock>();
    const sources: Source[] = [];

    for (const box of boxes) {
      const { amount, width, height, length, volume } = box.params;
      const source: Source = { box, remaining: amount };
      sources.push(source);
      const sides = this.sortedSides(width, length, height);
      const key = sides.join('-');
      const item = groups.getOrInsertComputed(key, () => ({
        sources: [],
        count: 0,
        volume,
        sides,
        turns: this.getOrientations(box.params, floor),
      }));

      if (amount > 0) item.sources.push(source);
      item.count += amount;
    }

    return { stock: [...groups.values()], sources };
  }

  private getOrientations(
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
    ].filter(
      ({ w, l, h }, i, turns) =>
        turns.findIndex((t) => t.w === w && t.l === l && t.h === h) === i &&
        this.fits(floor.w, w) &&
        this.fits(floor.l, l) &&
        this.fits(floor.h, h),
    );
  }

  private expandBlocks(blocks: Block[], stock: Stock[], swapAxes: boolean): Package.BoxShape[] {
    const placed: Package.BoxShape[] = [];
    const sourceIndex = stock.map(() => 0);

    for (const block of blocks) {
      const { group, h } = block;
      const sources = stock[group].sources;
      const put: PlaceBox = (x, y, z, w, l) => {
        const source = sources[sourceIndex[group]];
        placed.push({
          ...source.box,
          x: swapAxes ? z : x,
          y,
          z: swapAxes ? x : z,
          w: swapAxes ? l : w,
          h,
          l: swapAxes ? w : l,
        });

        source.remaining--;
        if (source.remaining === 0) sourceIndex[group]++;
      };

      if ('perLevel' in block) this.expandWheel(block, put);
      else this.expandGrid(block, put);
    }
    return placed;
  }

  private expandGrid(block: Grid, put: PlaceBox): void {
    for (let iy = 0; iy < block.ny; iy++) {
      const y = block.y + iy * block.h;
      for (let iz = 0; iz < block.nz; iz++) {
        const z = block.z + iz * block.l;
        for (let ix = 0; ix < block.nx; ix++) {
          put(block.x + ix * block.w, y, z, block.w, block.l);
        }
      }
    }
  }

  private expandWheel(block: Wheel, put: PlaceBox): void {
    const pattern = this.pinwheelPattern(block.w, block.l);
    const side = block.w + block.l;
    for (let i = 0; i < block.count; i += pattern.length) {
      const tile = Math.floor((i % block.perLevel) / pattern.length);
      const x = block.x + (tile % block.columns) * side;
      const y = block.y + Math.floor(i / block.perLevel) * block.h;
      const z = block.z + Math.floor(tile / block.columns) * side;
      const arms = Math.min(pattern.length, block.count - i);
      for (let j = 0; j < arms; j++) {
        const arm = pattern[j];
        put(x + arm.x, y, z + arm.z, arm.w, arm.l);
      }
    }
  }

  private collectUnplaced(sources: Source[]): Package.BoxData[] {
    const unplaced: Package.BoxData[] = [];
    for (const { box, remaining } of sources) {
      for (let i = 0; i < remaining; i++) {
        unplaced.push({ ...box, params: { ...box.params, amount: 1 } });
      }
    }
    return unplaced;
  }

  private planLoad(floor: Package.Space, stock: Stock[]): Layout {
    const load = this.prepareLoad(floor, stock);
    const { groups, total, volume, minWheelSide, starts } = load;
    const canMix = groups.length > 1 && this.fits(Math.min(floor.w, floor.l), minWheelSide);
    let best: Layout = { blocks: [], count: 0, height: 0 };
    if (!groups.length) return best;

    let space = floor;
    let step: number | undefined;
    for (const mixed of canMix ? [false, true] : [false]) {
      const attempts = mixed ? [undefined, ...starts] : [...starts, undefined];
      for (const start of attempts) {
        for (let attempt = 0; attempt < 2; attempt++) {
          if (start && !this.fits(space.h, start.turn.h)) break;
          const plan = this.pack(space, load, start, mixed ? 'area' : undefined);
          if (plan.count < best.count) break;
          if (plan.count === best.count && plan.height >= best.height) break;
          best = plan;
          if (best.count < total) break;

          const h = best.height * (1 - 4 * (TOL - 1));
          if (h * floor.w * floor.l < volume) return best;
          step ??= groups.reduce((n, g) => stock[g].sides.reduce(this.gcd, n), 0);
          if (Number.isInteger(step) && (best.height - step) * floor.w * floor.l < volume) {
            return best;
          }
          space = { ...floor, h };
        }
      }
    }

    if (canMix && best.count < total) {
      const alternative = this.pack(space, load, undefined, 'capacity');
      if (alternative.count > best.count) best = alternative;
    }
    return best.count === total ? best : this.searchPlacements(floor, load, best);
  }

  private prepareLoad(floor: Package.Space, stock: Stock[]): Load {
    const groups: number[] = [];
    let total = 0;
    let volume = 0;
    let minSide = Infinity;
    let largest: number | undefined;
    let smallest: number | undefined;
    let minWheelSide = Infinity;

    for (let i = 0; i < stock.length; i++) {
      const item = stock[i];
      if (!item.turns.length || !item.count) continue;
      groups.push(i);
      total += item.count;
      volume += item.count * item.volume;
      minSide = Math.min(minSide, item.sides[0]);
      if (largest === undefined || item.volume > stock[largest].volume) largest = i;
      if (smallest === undefined || item.volume <= stock[smallest].volume) smallest = i;
      if (item.count >= 4) {
        const [short, middle, long] = item.sides;
        if (short === long) continue;
        const other = short < middle ? middle : long;
        minWheelSide = Math.min(minWheelSide, short + other);
      }
    }

    const starts = this.getStarts(floor, stock, [largest, smallest]);
    return { stock, groups, total, volume, minSide, minWheelSide, starts };
  }

  private getStarts(floor: Package.Space, stock: Stock[], groups: (number | undefined)[]): Start[] {
    const starts: Start[] = [];
    for (const group of new Set(groups)) {
      if (group === undefined) continue;
      const choices = [];
      for (const turn of stock[group].turns) {
        const nx = this.fitCount(floor.w, turn.w);
        const nz = this.fitCount(floor.l, turn.l);
        choices.push({ group, turn, area: nx * turn.w * nz * turn.l, lengthUsed: nz * turn.l });
      }
      choices.sort((a, b) => b.area - a.area || b.lengthUsed - a.lengthUsed);
      starts.push(...choices);
    }
    return starts;
  }

  private pack(
    floor: Package.Space,
    load: Load,
    start?: Start,
    wheelPriority?: WheelPriority,
  ): Layout {
    const { stock, groups, minSide, minWheelSide } = load;
    const spaces = [floor];
    const plan: Plan = {
      blocks: [],
      active: new Set(groups),
      count: 0,
      height: 0,
      remaining: stock.map(({ count }) => count),
    };

    while (plan.active.size) {
      const space = spaces.pop();
      if (!space) break;
      const first = plan.blocks.length === 0 ? start : undefined;

      if (!first && plan.active.size === 1) {
        const [group] = plan.active;
        const layer = this.finalLayer(space, stock[group].turns, group, plan.remaining[group]);
        if (layer) {
          for (const block of layer) this.addBlock(plan, block);
          continue;
        }
      } else if (!first && wheelPriority && this.fits(Math.min(space.w, space.l), minWheelSide)) {
        const free = this.placeMixedWheel(space, stock, plan, wheelPriority);
        if (free) {
          this.queueSpaces(spaces, free, minSide);
          continue;
        }
      }

      const grid = this.chooseGrid(space, stock, plan, first);
      if (!grid) continue;
      this.addBlock(plan, grid);
      if (!plan.active.size) break;
      const free = this.splitSpace(space, grid.nx * grid.w, grid.ny * grid.h, grid.nz * grid.l);
      this.queueSpaces(spaces, free, minSide);
    }
    return { blocks: plan.blocks, count: plan.count, height: plan.height };
  }

  private addBlock(plan: Plan, block: Block): void {
    const wheel = 'perLevel' in block;
    const units = wheel ? block.count : block.nx * block.ny * block.nz;
    const top = wheel
      ? block.y + (Math.ceil(units / block.perLevel) - 1) * block.h + block.h
      : block.y + block.ny * block.h;
    plan.blocks.push(block);
    plan.remaining[block.group] -= units;
    if (plan.remaining[block.group] === 0) plan.active.delete(block.group);
    plan.count += units;
    plan.height = Math.max(plan.height, top);
  }

  private queueSpaces(queue: Package.Space[], additions: Package.Space[], minSide: number): void {
    for (const space of additions) {
      if (!this.fits(Math.min(space.w, space.h, space.l), minSide)) continue;
      const area = space.w * space.l;
      let lo = 0;
      let hi = queue.length;
      while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        const other = queue[mid];
        if (other.y > space.y || (other.y === space.y && other.w * other.l <= area)) lo = mid + 1;
        else hi = mid;
      }
      queue.splice(lo, 0, space);
    }
  }

  private splitSpace(space: Package.Space, w: number, h: number, l: number): Package.Space[] {
    const dw = space.w - w;
    const dl = space.l - l;
    const fullSideX = dw * space.l >= dl * space.w;
    return [
      { ...space, y: space.y + h, w, h: space.h - h, l },
      { ...space, x: space.x + w, w: dw, l: fullSideX ? space.l : l },
      { ...space, z: space.z + l, w: fullSideX ? w : space.w, l: dl },
    ].filter(({ w, l, h }) => w > 0 && l > 0 && h > 0);
  }

  private chooseGrid(
    space: Package.Space,
    stock: Stock[],
    plan: Plan,
    start?: Start,
  ): Grid | undefined {
    let bestVolume = 0;
    let bestHeight = Infinity;
    let best: Grid | undefined;
    const { x, y, z } = space;
    const [short, middle, long] = this.sortedSides(space.w, space.l, space.h);

    for (const group of start ? [start.group] : plan.active) {
      const item = stock[group];
      const count = plan.remaining[group];
      if (count * item.volume < bestVolume) continue;

      const [boxShort, boxMiddle, boxLong] = item.sides;
      if (!this.fits(short, boxShort) || !this.fits(middle, boxMiddle) || !this.fits(long, boxLong))
        continue;

      for (const { w, l, h } of start ? [start.turn] : item.turns) {
        const cols = Math.min(count, this.fitCount(space.w, w));
        if (!cols) continue;
        const rows = Math.min(count, this.fitCount(space.l, l));
        if (!rows) continue;
        const levels = this.fitCount(space.h, h);
        if (!levels) continue;

        const orders = cols * rows <= count ? 1 : 2;
        for (let order = 0; order < orders; order++) {
          const nx = order === 0 ? cols : Math.floor(count / rows);
          const nz = order === 0 ? Math.min(rows, Math.floor(count / cols)) : rows;
          const ny = Math.min(levels, Math.floor(count / (nx * nz)));
          const volume = nx * ny * nz * item.volume;
          const height = ny * h;
          if (volume > bestVolume || (volume === bestVolume && height < bestHeight)) {
            bestVolume = volume;
            bestHeight = height;
            best = { x, y, z, w, l, h, group, nx, ny, nz };
          }
        }
      }
    }
    return best;
  }

  private sortedSides(w: number, l: number, h: number): Stock['sides'] {
    const narrow = Math.min(w, l);
    const wide = Math.max(w, l);
    return [Math.min(narrow, h), Math.max(narrow, Math.min(wide, h)), Math.max(wide, h)];
  }

  private finalLayer(
    space: Package.Space,
    turns: Package.BoxOrientation[],
    group: number,
    remaining: number,
  ): Block[] | undefined {
    const { minHeight, maxCount } = this.getLayerLimits(space, turns);
    const count = Math.min(remaining, maxCount);
    if (!count) return;

    const rows = this.chooseRows(space, turns, count);
    const rowHeight = rows?.turn.h ?? Infinity;
    if (count >= 4 && rowHeight > minHeight) {
      const wheel = this.chooseWheel(space, turns, group, count, rowHeight);
      if (wheel) return [wheel];
    }
    return rows ? this.createRowBlocks(space, rows, group, count) : undefined;
  }

  private getLayerLimits(
    space: Package.Space,
    turns: Package.BoxOrientation[],
  ): { minHeight: number; maxCount: number } {
    let minHeight = Infinity;
    let minFootprint = Infinity;
    let shape: Package.BoxOrientation | undefined;
    for (const turn of turns) {
      if (!this.fits(space.h, turn.h)) continue;
      shape ??= turn;
      minHeight = Math.min(minHeight, turn.h);
      minFootprint = Math.min(minFootprint, turn.w * turn.l);
    }
    if (!shape) return { minHeight, maxCount: 0 };

    const area = space.w * space.l;
    const maxCount =
      this.fitCount(space.h, minHeight) < 2
        ? this.fitCount(area, minFootprint)
        : this.fitCount(area * space.h, shape.w * shape.l * shape.h);
    return { minHeight, maxCount };
  }

  private chooseRows(
    space: Package.Space,
    turns: Package.BoxOrientation[],
    count: number,
  ): RowLayout | undefined {
    let best: RowLayout | undefined;
    for (const turn of turns) {
      const { w, l, h } = turn;
      if (!this.fits(space.h, h) || (best && h > best.turn.h)) continue;
      const rows = Math.min(count, this.fitCount(space.l, l));
      if (!rows) continue;
      const maxCols = Math.min(this.fitCount(space.w, w), Math.ceil(count / rows));
      const rotatedRows = Math.min(count, this.fitCount(space.l, w));

      for (let cols = 1; cols <= maxCols; cols++) {
        const stripWidth = cols * w;
        const freeWidth = Math.max(0, space.w - stripWidth);
        const rotatedCols = Math.min(count, this.fitCount(freeWidth, l));
        const first = cols * rows;
        const capacity = first + rotatedCols * rotatedRows;
        if (capacity < count) continue;
        if (best && h === best.turn.h) {
          if (capacity < best.capacity) continue;
          if (capacity === best.capacity && first <= best.first) continue;
        }
        best = { turn, stripWidth, first, capacity };
      }
    }
    return best;
  }

  private createRowBlocks(
    space: Package.Space,
    rows: RowLayout,
    group: number,
    count: number,
  ): Grid[] {
    const { w, h, l } = rows.turn;
    const grids: Grid[] = [];
    const addRows = (x: number, width: number, length: number, n: number): void => {
      if (!n) return;
      const perColumn = Math.min(count, this.fitCount(space.l, length));
      const nx = Math.floor(n / perColumn);
      const tail = n % perColumn;
      const base = { x, y: space.y, z: space.z, w: width, h, l: length, group, ny: 1 };
      if (nx) grids.push({ ...base, nx, nz: perColumn });
      if (tail) grids.push({ ...base, x: x + nx * width, nx: 1, nz: tail });
    };

    const first = Math.min(count, rows.first);
    addRows(space.x, w, l, first);
    addRows(space.x + rows.stripWidth, l, w, count - first);
    return grids;
  }

  private chooseWheel(
    space: Package.Space,
    turns: Package.BoxOrientation[],
    group: number,
    count: number,
    maxHeight: number,
  ): Wheel | undefined {
    let bestHeight = maxHeight;
    let wheel: Wheel | undefined;
    for (const t of turns) {
      if (t.w <= t.l || t.h >= bestHeight) continue;
      const side = t.w + t.l;
      const columns = this.fitCount(space.w, side);
      const perLevel = 4 * columns * this.fitCount(space.l, side);
      if (!perLevel) continue;
      const levels = Math.ceil(count / perLevel);
      const height = levels * t.h;
      if (levels <= this.fitCount(space.h, t.h) && height < bestHeight) {
        wheel = { x: space.x, y: space.y, z: space.z, ...t, group, count, columns, perLevel };
        bestHeight = height;
      }
    }
    return wheel;
  }

  private pinwheelPattern(w: number, l: number): Pick<Package.Space, 'x' | 'z' | 'w' | 'l'>[] {
    return [
      { x: 0, z: 0, w, l },
      { x: w, z: 0, w: l, l: w },
      { x: l, z: w, w, l },
      { x: 0, z: l, w: l, l: w },
    ];
  }

  private placeMixedWheel(
    space: Package.Space,
    stock: Stock[],
    plan: Plan,
    priority: WheelPriority,
  ): Package.Space[] | undefined {
    const arm = this.chooseWheelArm(space, stock, plan, priority);
    if (!arm) return;

    const { w, h, l, ny } = arm;
    const side = w + l;
    const gap = w - l;
    const height = ny * h;
    const center = { x: space.x + l, y: space.y, z: space.z + l, w: gap, h: height, l: gap };
    const arms = this.pinwheelPattern(w, l).map((p) => ({
      ...arm,
      x: space.x + p.x,
      z: space.z + p.z,
      w: p.w,
      l: p.l,
    }));
    for (const grid of arms) this.addBlock(plan, grid);
    const fill = this.chooseGrid(center, stock, plan);
    if (
      fill &&
      this.fits(fill.nx * fill.w, gap) &&
      this.fits(fill.nz * fill.l, gap) &&
      this.fits(fill.ny * fill.h, height)
    ) {
      this.addBlock(plan, fill);
      return this.splitSpace(space, side, height, side);
    }

    const free = this.splitSpace(space, side, space.h, side);
    free.push({ ...center, h: space.h });
    const freeHeight = space.h - height;
    if (freeHeight > 0) {
      for (const { x, y, z, w, l } of arms) {
        free.push({ x, y: y + height, z, w, h: freeHeight, l });
      }
    }
    return free;
  }

  private chooseWheelArm(
    space: Package.Space,
    stock: Stock[],
    plan: Plan,
    priority: WheelPriority,
  ): Grid | undefined {
    const { firstGroup, firstSide, secondSide } = this.getCenterSizes(space.h, stock, plan.active);
    const narrow = Math.min(space.w, space.l);
    let arm: Grid | undefined;
    let bestScore = 0;
    let bestHeight = Infinity;

    for (const group of plan.active) {
      const item = stock[group];
      const rings = Math.floor(plan.remaining[group] / 4);
      if (rings < 1) continue;
      const [short, middle, long] = item.sides;
      const centerSide = group === firstGroup ? secondSide : firstSide;
      if (!this.fits(narrow, short + middle)) continue;
      if (!this.fits(long - short, centerSide)) continue;
      for (const { w, h, l } of item.turns) {
        if (w <= l || (priority === 'area' && w * l <= bestScore)) continue;
        if (!this.fits(w - l, centerSide)) continue;
        const side = w + l;
        const tiles = this.fitCount(space.w, side) * this.fitCount(space.l, side);
        if (!tiles) continue;
        const levels = this.fitCount(space.h, h);
        if (!levels) continue;
        const ny = Math.min(levels, Math.ceil(rings / tiles));
        const score = priority === 'area' ? w * l : Math.min(rings, tiles * levels);
        const height = ny * h;
        if (score < bestScore || (score === bestScore && height >= bestHeight)) continue;
        arm = { x: space.x, y: space.y, z: space.z, w, h, l, group, nx: 1, ny, nz: 1 };
        bestScore = score;
        bestHeight = height;
      }
    }
    return arm;
  }

  private getCenterSizes(
    height: number,
    stock: Stock[],
    active: Set<number>,
  ): { firstGroup: number; firstSide: number; secondSide: number } {
    let firstGroup = -1;
    let firstSide = Infinity;
    let secondSide = Infinity;
    for (const group of active) {
      const [short, middle, long] = stock[group].sides;
      if (!this.fits(height, short)) continue;
      const side = this.fits(height, long) ? middle : long;
      if (side < firstSide) {
        secondSide = firstSide;
        firstSide = side;
        firstGroup = group;
      } else if (side < secondSide) {
        secondSide = side;
      }
    }
    return { firstGroup, firstSide, secondSide };
  }

  private searchPlacements(floor: Package.Space, load: Load, best: Layout): Layout {
    const { stock, groups } = load;
    const { upperBound, largest } = this.getSearchBounds(floor, load);
    if (upperBound <= best.count) return best;

    const choices = groups.flatMap((group) =>
      stock[group].turns.map((turn) => ({ group, ...turn })),
    );
    choices.sort((a, b) => b.w * b.l - a.w * a.l || a.h - b.h);
    const passes = this.createSearchPasses(floor.h, load, largest, upperBound);

    for (const pass of passes) {
      if (best.count >= pass.limit) continue;
      const remaining = stock.map((item) => Math.floor(item.count / pass.copies));
      const ceiling = floor.h / pass.copies;
      const usable = choices.filter((t) => remaining[t.group] && this.fits(ceiling, t.h));
      const result = this.searchSurfacePass(floor, usable, remaining, pass, best);
      best = result.best;
      if (best.count >= upperBound) return best;
      if (result.truncated && pass.round < 2 && best.count < result.limit) {
        passes.push({ ...pass, round: pass.round + 1, limit: result.limit });
      }
    }
    return best;
  }

  private getSearchBounds(
    floor: Package.Space,
    { stock, groups }: Load,
  ): { upperBound: number; largest: Stock } {
    const bySize = groups
      .map((group) => {
        const [a, b, c] = stock[group].sides;
        return { group, size: a * b * c };
      })
      .sort((a, b) => a.size - b.size);
    let freeVolume = floor.w * floor.l * floor.h;
    let upperBound = 0;
    for (const { group, size } of bySize) {
      const available = this.fitCount(Math.max(0, freeVolume), size);
      const units = Math.min(stock[group].count, available);
      upperBound += units;
      if (units < stock[group].count) break;
      freeVolume -= units * size;
    }
    return { upperBound, largest: stock[bySize[bySize.length - 1].group] };
  }

  private createSearchPasses(
    height: number,
    { stock, groups }: Load,
    largest: Stock,
    upperBound: number,
  ): SearchPass[] {
    let divisor = 0;
    for (const group of groups) {
      divisor = this.gcd(divisor, stock[group].count);
      if (divisor === 1) break;
    }
    const repeats = new Set([
      divisor,
      ...largest.turns.map((t) => Math.min(largest.count, this.fitCount(height, t.h))),
    ]);
    const factors = [...repeats]
      .filter((n) => n > 1)
      .sort((a, b) => b - a)
      .concat(1);
    const passes: SearchPass[] = [];
    for (const layered of [false, true]) {
      for (const copies of factors) {
        passes.push({ copies, layered, round: 0, limit: upperBound });
      }
    }
    return passes;
  }

  private getPassLimits(
    choices: PlacementChoice[],
    remaining: number[],
    capacity: number,
  ): { spare: number; units: number; largestVolume: number } {
    const volumes = new Map<number, number>();
    for (const t of choices) volumes.set(t.group, t.w * t.h * t.l);

    let spare = capacity;
    let units = 0;
    let largestVolume = 0;
    for (const [group, volume] of volumes) {
      spare -= remaining[group] * volume;
      units += remaining[group];
      largestVolume = Math.max(largestVolume, volume);
    }
    return { spare, units, largestVolume };
  }

  private searchSurfacePass(
    floor: Package.Space,
    choices: PlacementChoice[],
    remaining: number[],
    pass: SearchPass,
    best: Layout,
  ): { best: Layout; limit: number; truncated: boolean } {
    const { copies, layered, round } = pass;
    const ceiling = floor.h / copies;
    const capacity = floor.w * floor.l * ceiling;
    const { spare, units, largestVolume } = this.getPassLimits(choices, remaining, capacity);
    const limit = Math.min(pass.limit, units * copies);
    if (limit <= best.count) return { best, limit, truncated: false };

    const tolerance = 4 * (TOL - 1) * choices.length * capacity;
    const alignEdges =
      layered &&
      (!Number.isInteger(floor.w) ||
        !Number.isInteger(floor.l) ||
        choices.some((t) => !Number.isInteger(t.w) || !Number.isInteger(t.l)));
    const layers = layered ? this.groupByHeight(choices) : new Map<number, LayerChoices>();
    let workLeft = (copies === 1 ? 60_000 : 16_000) * 2 ** round;
    const depthLimit = 96 + 48 * round;
    let reachedDepthLimit = false;

    const path: SearchStep[] = [];
    const surfaces: Surface[][] = [];
    let pathLength = 0;

    const flatSurface = (y: number): Surface[] => [
      { x: 0, z: 0, right: floor.w, back: floor.l, y },
    ];

    const rankLayers = (base: number): Layer[] => {
      const options = [];
      const floorArea = floor.w * floor.l;
      for (const [h, layer] of layers) {
        if (workLeft <= 0) break;
        if (!this.fits(ceiling - base, h)) continue;
        let area = 0;
        for (const [group, footprint] of layer.areas) area += remaining[group] * footprint;
        workLeft -= layer.areas.size;
        if (area <= 0) continue;
        options.push({ base, h, turns: layer.turns, coverage: Math.min(floorArea, area) });
      }
      return options.sort((a, b) => b.coverage - a.coverage || b.h - a.h);
    };

    const visit = (
      surface: Surface[],
      count: number,
      height: number,
      depth: number,
      skipped: number,
      layer?: Layer,
    ): void => {
      if (count > best.count) {
        const blocks = this.buildGridsFromPath(path, pathLength, copies);
        best = { blocks, count, height };
      }
      if (best.count >= limit || --workLeft <= 0) return;
      if (depth >= depthLimit) {
        reachedDepthLimit = true;
        return;
      }

      const index = this.findAnchorIndex(surface, ceiling);
      if (index < 0) return;
      const anchor = surface[index];
      const { x, y, z } = anchor;
      if (layered && y !== layer?.base) {
        const support = surface.every((s) => s.y === y) ? flatSurface(y) : surface;
        for (const option of rankLayers(y)) {
          if (best.count >= limit || workLeft <= 0) break;
          visit(support, count, height, depth, skipped, option);
        }
        return;
      }

      const turns = layer?.turns ?? choices;
      for (let i = 0; i < turns.length; i++) {
        if (best.count >= limit || --workLeft <= 0) return;
        const turn = turns[i];
        const { group, w, h, l } = turn;
        if (!remaining[group] || !this.fits(floor.w - x, w) || !this.fits(floor.l - z, l)) continue;
        const levels = Math.min(layer ? 1 : remaining[group], this.fitCount(ceiling - y, h));
        if (!levels) continue;

        workLeft -= surface.length;
        surfaces[depth] ??= [];
        const rest = surfaces[depth];
        const top = this.cutSurface(surface, anchor, turn, rest, alignEdges);
        if (!top) continue;
        let step = path[pathLength];
        if (step) {
          step.turn = turn;
          step.anchor = anchor;
        } else {
          step = { turn, anchor, ny: 0 };
          path.push(step);
        }

        for (let ny = levels; ; ny = 1) {
          top.y = y + ny * h;
          step.ny = ny * copies;
          pathLength++;
          remaining[group] -= ny;
          rest.push(top);
          const nextHeight = Math.max(height, top.y * copies);
          visit(rest, count + step.ny, nextHeight, depth + 1, skipped, layer);
          rest.pop();
          remaining[group] += ny;
          pathLength--;
          if (best.count >= limit || workLeft <= 0) return;
          if (ny === 1) break;
        }
      }

      if (surface.length === 1) return;
      const lost = skipped + (anchor.right - x) * (anchor.back - z) * (ceiling - y);
      const mayOmit =
        layered && units * copies <= limit ? 0 : units - Math.floor(best.count / copies) - 1;
      if (lost > spare + mayOmit * largestVolume + tolerance) return;
      surface[index] = { ...anchor, y: Infinity };
      visit(surface, count, height, depth + 1, lost, layer);
      surface[index] = anchor;
    };

    visit(flatSurface(0), 0, 0, 0, 0);
    return { best, limit, truncated: workLeft <= 0 || reachedDepthLimit };
  }

  private groupByHeight(choices: PlacementChoice[]): Map<number, LayerChoices> {
    const layers = new Map<number, LayerChoices>();
    for (const turn of choices) {
      const layer = layers.getOrInsertComputed(turn.h, () => ({
        turns: [],
        areas: new Map(),
      }));
      layer.turns.push(turn);
      layer.areas.set(turn.group, turn.w * turn.l);
    }
    return layers;
  }

  private findAnchorIndex(surface: Surface[], ceiling: number): number {
    let anchorIndex = -1;
    let anchor: Surface | undefined;
    for (let i = 0; i < surface.length; i++) {
      const s = surface[i];
      if (s.y >= ceiling) continue;
      if (
        !anchor ||
        s.y < anchor.y ||
        (s.y === anchor.y && (s.z < anchor.z || (s.z === anchor.z && s.x < anchor.x)))
      ) {
        anchor = s;
        anchorIndex = i;
      }
    }
    return anchorIndex;
  }

  private buildGridsFromPath(path: SearchStep[], length: number, copies: number): Grid[] {
    const blocks: Grid[] = [];
    for (let i = 0; i < length; i++) {
      const { turn, anchor, ny } = path[i];
      const { group, w, l, h } = turn;
      const { x, y, z } = anchor;
      blocks.push({ group, x, y: y * copies, z, w, h, l, nx: 1, ny, nz: 1 });
    }
    return blocks;
  }

  private cutSurface(
    surface: Surface[],
    anchor: Surface,
    { w, l }: PlacementChoice,
    rest: Surface[],
    alignEdges: boolean,
  ): Surface | undefined {
    const { x, y, z } = anchor;
    const right = alignEdges ? this.alignLayerEdge(x + w, surface, 'x', 'right') : x + w;
    const back = alignEdges ? this.alignLayerEdge(z + l, surface, 'z', 'back') : z + l;
    if (alignEdges && (right <= x || back <= z)) return;

    let written = 0;
    for (const s of surface) {
      const x0 = Math.max(x, s.x);
      const x1 = Math.min(right, s.right);
      const z0 = Math.max(z, s.z);
      const z1 = Math.min(back, s.back);
      if (x1 <= x0 || z1 <= z0) {
        rest[written++] = s;
        continue;
      }
      if (s.y !== y) return;
      if (s.x < x0) rest[written++] = { x: s.x, z: s.z, right: x0, back: s.back, y };
      if (x1 < s.right) rest[written++] = { x: x1, z: s.z, right: s.right, back: s.back, y };
      if (s.z < z0) rest[written++] = { x: x0, z: s.z, right: x1, back: z0, y };
      if (z1 < s.back) rest[written++] = { x: x0, z: z1, right: x1, back: s.back, y };
    }
    rest.length = written;
    return { x, z, right, back, y };
  }

  private alignLayerEdge(
    edge: number,
    surface: Surface[],
    start: 'x' | 'z',
    end: 'right' | 'back',
  ): number {
    let distance = 2 * (TOL - 1) * Math.abs(edge);
    let nearest = edge;
    for (const piece of surface) {
      const a = piece[start];
      const b = piece[end];
      const coordinate = Math.abs(a - edge) <= Math.abs(b - edge) ? a : b;
      const gap = Math.abs(coordinate - edge);
      if (gap === 0) return edge;
      if (gap < distance) {
        distance = gap;
        nearest = coordinate;
      }
    }
    return nearest;
  }

  private fits(available: number, size: number): boolean {
    return (available / size) * TOL >= 1;
  }

  private fitCount(available: number, size: number): number {
    return Math.floor((available / size) * TOL);
  }

  private gcd(a: number, b: number): number {
    while (b) [a, b] = [b, a % b];
    return a;
  }
}
