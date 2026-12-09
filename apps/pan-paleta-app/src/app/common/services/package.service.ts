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
  sides: number[];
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
      const sides = [width, height, length].sort((a, b) => a - b);
      const key = sides.join('-');
      const item = groups.getOrInsertComputed(key, () => ({
        sources: [],
        count: 0,
        volume,
        sides,
        turns: this.rotateBox(box.params, floor),
      }));
      if (source.count > 0) item.sources.push(source);
      item.count += amount;
    }

    const stock = [...groups.values()];
    const plan = this.planLoad(floor, stock);
    const result: Package.Result = { pallet, placed: [], unplaced: [] };
    const sourceIndex = stock.map(() => 0);
    for (const block of plan.blocks) {
      const { group, h } = block;
      const lines = stock[group].sources;
      let source = lines[sourceIndex[group]];
      const put = (x: number, y: number, z: number, w: number, l: number): void => {
        result.placed.push({
          ...source.box,
          x: swap ? z : x,
          y,
          z: swap ? x : z,
          w: swap ? l : w,
          h,
          l: swap ? w : l,
        });
        if (++source.used === source.count) source = lines[++sourceIndex[group]];
      };
      if ('perLevel' in block) {
        const pattern = this.pinwheelPattern(block.w, block.l);
        const side = block.w + block.l;
        for (let i = 0; i < block.count; i += pattern.length) {
          const tile = Math.floor((i % block.perLevel) / pattern.length);
          const x = block.x + (tile % block.columns) * side;
          const y = block.y + Math.floor(i / block.perLevel) * h;
          const z = block.z + Math.floor(tile / block.columns) * side;
          const arms = Math.min(pattern.length, block.count - i);
          for (let j = 0; j < arms; j++) {
            const arm = pattern[j];
            put(x + arm.x, y, z + arm.z, arm.w, arm.l);
          }
        }
      } else {
        for (let iy = 0; iy < block.ny; iy++) {
          const y = block.y + iy * h;
          for (let iz = 0; iz < block.nz; iz++) {
            const z = block.z + iz * block.l;
            for (let ix = 0; ix < block.nx; ix++) {
              put(block.x + ix * block.w, y, z, block.w, block.l);
            }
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

  private pack(
    floor: Package.Space,
    stock: Stock[],
    groups: number[],
    minSide: number,
    minWheelSide: number,
    start?: Start,
    wheelPriority?: WheelPriority,
  ): Layout {
    const spaces = [floor];
    const plan: Plan = {
      blocks: [],
      active: new Set(groups),
      count: 0,
      height: 0,
      remaining: stock.map(({ count }) => count),
    };
    while (spaces.length && plan.active.size) {
      const space = spaces[spaces.length - 1];
      spaces.pop();
      const first = plan.blocks.length === 0 ? start : undefined;
      if (!first) {
        if (plan.active.size === 1) {
          const group = plan.active.values().next().value as number;
          const layer = this.finalLayer(space, stock[group], group, plan.remaining[group]);
          if (layer) {
            for (const grid of layer) this.addBlock(plan, grid);
            if (plan.remaining[group] === 0) break;
            continue;
          }
        } else if (wheelPriority && this.fits(Math.min(space.w, space.l), minWheelSide)) {
          const free = this.placeMixedWheel(space, stock, plan, wheelPriority);
          if (free) {
            this.queueSpaces(spaces, free, minSide);
            continue;
          }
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

  private planLoad(floor: Package.Space, stock: Stock[]): Layout {
    const groups: number[] = [];
    let total = 0;
    let minSide = Infinity;
    let largest: number | undefined;
    let smallest: number | undefined;
    let minWheelSide = Infinity;
    for (let i = 0; i < stock.length; i++) {
      const item = stock[i];
      if (!item.turns.length || !item.count) continue;
      groups.push(i);
      total += item.count;
      minSide = Math.min(minSide, item.sides[0]);
      // При равенстве объёмов сохраняем первый максимум и последний минимум.
      if (largest === undefined || item.volume > stock[largest].volume) largest = i;
      if (smallest === undefined || item.volume <= stock[smallest].volume) smallest = i;
      if (item.count >= 4) {
        const [short, middle, long] = item.sides;
        if (short < long)
          minWheelSide = Math.min(minWheelSide, short + (short < middle ? middle : long));
      }
    }

    const starts: Start[] = [];
    for (const group of new Set([largest, smallest])) {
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

    let best: Layout = { blocks: [], count: 0, height: 0 };

    const canMix = groups.length > 1 && this.fits(Math.min(floor.w, floor.l), minWheelSide) > 0;
    for (const mixedWheels of canMix ? [false, true] : [false]) {
      const attempts = mixedWheels ? [undefined, ...starts] : [...starts, undefined];
      for (const start of attempts) {
        const plan = this.pack(
          floor,
          stock,
          groups,
          minSide,
          minWheelSide,
          start,
          mixedWheels ? 'area' : undefined,
        );
        if (plan.count > best.count || (plan.count === best.count && plan.height < best.height)) {
          best = plan;
        }
        if (best.count === total) return best;
      }
    }

    if (canMix) {
      const alternative = this.pack(
        floor,
        stock,
        groups,
        minSide,
        minWheelSide,
        undefined,
        'capacity',
      );
      if (alternative.count > best.count) best = alternative;
    }
    return best.count === total ? best : this.searchPlacements(floor, stock, groups, best);
  }

  private searchPlacements(
    floor: Package.Space,
    stock: Stock[],
    groups: number[],
    best: Layout,
  ): Layout {
    const bySize = groups
      .map((group) => {
        const [a, b, c] = stock[group].sides;
        return { group, size: a * b * c };
      })
      .sort((a, b) => a.size - b.size);
    const floorVolume = floor.w * floor.l * floor.h;

    let freeVolume = floorVolume;
    let upperBound = 0;
    for (const { group, size } of bySize) {
      const units = Math.min(stock[group].count, this.fits(Math.max(0, freeVolume), size));
      upperBound += units;
      if (units < stock[group].count) break;
      freeVolume -= units * size;
    }
    if (upperBound <= best.count) return best;

    const choices = groups.flatMap((group) =>
      stock[group].turns.map((turn) => ({ group, ...turn })),
    );
    choices.sort((a, b) => b.w * b.l - a.w * a.l || a.h - b.h);

    let divisor = 0;
    for (const group of groups) {
      let n = stock[group].count;
      while (n) [divisor, n] = [n, divisor % n];
      if (divisor === 1) break;
    }
    const largest = stock[bySize[bySize.length - 1].group];
    const repeats = new Set([
      divisor,
      ...largest.turns.map((t) => Math.min(largest.count, this.fits(floor.h, t.h))),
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

    for (let i = 0; i < passes.length; i++) {
      const pass = passes[i];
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

  private searchSurfacePass(
    floor: Package.Space,
    choices: PlacementChoice[],
    remaining: number[],
    pass: SearchPass,
    best: Layout,
  ): { best: Layout; limit: number; truncated: boolean } {
    const { copies, layered, round } = pass;
    const path: Grid[] = [];
    let pathLength = 0;

    const surfaces: Surface[][] = [];
    let workLeft = (copies === 1 ? 60000 : 16000) * 2 ** round;
    const depthLimit = 96 + 48 * round;
    let reachedDepthLimit = false;
    const ceiling = floor.h / copies;
    const capacity = floor.w * floor.l * ceiling;
    let spare = capacity;
    let units = 0;
    let largestVolume = 0;
    const groupVolumes = new Map<number, number>();
    for (const t of choices) groupVolumes.set(t.group, t.w * t.h * t.l);
    for (const [group, volume] of groupVolumes) {
      spare -= remaining[group] * volume;
      units += remaining[group];
      largestVolume = Math.max(largestVolume, volume);
    }
    const limit = Math.min(pass.limit, units * copies);
    if (limit <= best.count) return { best, limit, truncated: false };
    const tolerance = 16 * Number.EPSILON * choices.length * capacity;
    const layers = new Map<number, LayerChoices>();
    const alignEdges =
      layered &&
      (![floor.w, floor.l].every(Number.isInteger) ||
        choices.some((t) => !Number.isInteger(t.w) || !Number.isInteger(t.l)));
    if (layered) {
      for (const turn of choices) {
        const layer = layers.getOrInsertComputed(turn.h, () => ({ turns: [], areas: new Map() }));
        layer.turns.push(turn);
        layer.areas.set(turn.group, turn.w * turn.l);
      }
    }
    const visit = (
      surface: Surface[],
      count: number,
      height: number,
      depth: number,
      skipped: number,
      layerBase?: number,
      layerTurns?: PlacementChoice[],
    ): void => {
      if (count > best.count) {
        const blocks: Grid[] = [];
        for (let i = 0; i < pathLength; i++) blocks.push({ ...path[i] });
        best = { blocks, count, height };
      }
      if (best.count >= limit || --workLeft <= 0) return;
      if (depth >= depthLimit) {
        reachedDepthLimit = true;
        return;
      }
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
      if (!anchor) return;
      const { x, y, z } = anchor;
      if (layered && y !== layerBase) {
        const options = [];
        for (const [h, layer] of layers) {
          if (workLeft <= 0) return;
          if (!this.fits(ceiling - y, h)) continue;
          let area = 0;
          for (const [group, footprint] of layer.areas) area += remaining[group] * footprint;
          workLeft -= layer.areas.size;
          if (area > 0)
            options.push({ h, turns: layer.turns, coverage: Math.min(floor.w * floor.l, area) });
        }
        options.sort((a, b) => b.coverage - a.coverage || b.h - a.h);

        const support = surface.every((s) => s.y === y)
          ? [{ x: 0, z: 0, right: floor.w, back: floor.l, y }]
          : surface;
        for (const option of options) {
          if (best.count >= limit || workLeft <= 0) break;
          visit(support, count, height, depth, skipped, y, option.turns);
        }
        return;
      }
      const turns = layerTurns ?? choices;
      for (let i = 0; i < turns.length; i++) {
        if (best.count >= limit || --workLeft <= 0) return;
        const { group, w, h, l } = turns[i];
        if (!remaining[group] || !this.fits(floor.w - x, w) || !this.fits(floor.l - z, l)) continue;
        const levels = Math.min(layerTurns ? 1 : remaining[group], this.fits(ceiling - y, h));
        if (!levels) continue;
        workLeft -= surface.length;
        const right = alignEdges ? this.alignLayerEdge(x + w, surface, 'x', 'right') : x + w;
        const back = alignEdges ? this.alignLayerEdge(z + l, surface, 'z', 'back') : z + l;
        if (alignEdges && (right <= x || back <= z)) continue;
        surfaces[depth] ??= [];
        const rest = surfaces[depth];
        if (!this.cutSurface(surface, anchor, right, back, rest)) continue;
        path[pathLength] ??= { group, x, y, z, w, h, l, nx: 1, ny: 1, nz: 1 };
        const step = path[pathLength];
        step.group = group;
        step.x = x;
        step.y = y * copies;
        step.z = z;
        step.w = w;
        step.h = h;
        step.l = l;

        for (let ny = levels; ; ny = 1) {
          const top = y + ny * h;
          step.ny = ny * copies;
          pathLength++;
          remaining[group] -= ny;
          rest.push({ x, z, right, back, y: top });
          visit(
            rest,
            count + ny * copies,
            Math.max(height, top * copies),
            depth + 1,
            skipped,
            layerBase,
            layerTurns,
          );
          rest.pop();
          remaining[group] += ny;
          pathLength--;
          if (best.count >= limit || workLeft <= 0) return;
          if (ny === 1) break;
        }
      }

      if (surface.length > 1) {
        const lost = skipped + (anchor.right - x) * (anchor.back - z) * (ceiling - y);

        const mayOmit =
          layered && units * copies <= limit ? 0 : units - Math.floor(best.count / copies) - 1;
        if (lost <= spare + mayOmit * largestVolume + tolerance) {
          surface[anchorIndex] = { ...anchor, y: Infinity };
          visit(surface, count, height, depth + 1, lost, layerBase, layerTurns);
          surface[anchorIndex] = anchor;
        }
      }
    };
    visit([{ x: 0, z: 0, right: floor.w, back: floor.l, y: 0 }], 0, 0, 0, 0);
    return { best, limit, truncated: workLeft <= 0 || reachedDepthLimit };
  }

  private cutSurface(
    surface: Surface[],
    anchor: Surface,
    right: number,
    back: number,
    rest: Surface[],
  ): boolean {
    const { x, y, z } = anchor;

    for (const s of surface) {
      if (
        s.y !== y &&
        Math.min(right, s.right) > Math.max(x, s.x) &&
        Math.min(back, s.back) > Math.max(z, s.z)
      )
        return false;
    }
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
      if (s.x < x0) rest[written++] = { x: s.x, z: s.z, right: x0, back: s.back, y };
      if (x1 < s.right) rest[written++] = { x: x1, z: s.z, right: s.right, back: s.back, y };
      if (s.z < z0) rest[written++] = { x: x0, z: s.z, right: x1, back: z0, y };
      if (z1 < s.back) rest[written++] = { x: x0, z: z1, right: x1, back: s.back, y };
    }
    rest.length = written;
    return true;
  }

  private alignLayerEdge(
    edge: number,
    surface: Surface[],
    start: 'x' | 'z',
    end: 'right' | 'back',
  ): number {
    let distance = 8 * Number.EPSILON * Math.abs(edge);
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
    let arm: Grid | undefined;
    let bestScore = 0;
    let bestHeight = Infinity;
    let firstGroup = -1;
    let firstSide = Infinity;
    let secondSide = Infinity;
    const narrow = Math.min(space.w, space.l);
    for (const group of plan.active) {
      const [short, middle, long] = stock[group].sides;
      if (!this.fits(space.h, short)) continue;
      const side = this.fits(space.h, long) ? middle : long;
      if (side < firstSide) {
        secondSide = firstSide;
        firstSide = side;
        firstGroup = group;
      } else if (side < secondSide) {
        secondSide = side;
      }
    }
    for (const group of plan.active) {
      const item = stock[group];
      const rings = Math.floor(plan.remaining[group] / 4);
      if (rings < 1) continue;
      const [short, middle, long] = item.sides;
      const centerSide = group === firstGroup ? secondSide : firstSide;
      if (!this.fits(narrow, short + middle) || !this.fits(long - short, centerSide)) continue;
      for (const { w, h, l } of item.turns) {
        if (w <= l || (priority === 'area' && w * l <= bestScore)) continue;
        if (!this.fits(w - l, centerSide)) continue;
        const side = w + l;
        const tiles = this.fits(space.w, side) * this.fits(space.l, side);
        if (!tiles) continue;
        const levels = this.fits(space.h, h);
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
      this.fits(fill.nx * fill.w, gap) >= 1 &&
      this.fits(fill.nz * fill.l, gap) >= 1 &&
      this.fits(fill.ny * fill.h, height) >= 1
    ) {
      this.addBlock(plan, fill);
      return this.splitSpace(space, side, height, side);
    }

    const free = this.splitSpace(space, side, space.h, side);
    free.push({ ...center, h: space.h });
    if (space.h > height) {
      for (const grid of arms) {
        free.push({
          x: grid.x,
          y: grid.y + height,
          z: grid.z,
          w: grid.w,
          h: space.h - height,
          l: grid.l,
        });
      }
    }
    return free;
  }

  private finalLayer(
    space: Package.Space,
    item: Stock,
    group: number,
    remaining: number,
  ): Block[] | undefined {
    const turns = item.turns;
    let minHeight = Infinity;
    let minFootprint = Infinity;
    let shape: Package.BoxOrientation | undefined;
    for (const turn of turns) {
      if (!this.fits(space.h, turn.h)) continue;
      shape ??= turn;
      minHeight = Math.min(minHeight, turn.h);
      minFootprint = Math.min(minFootprint, turn.w * turn.l);
    }
    if (!shape) return;
    const maxCount =
      this.fits(space.h, minHeight) === 1
        ? this.fits(space.w * space.l, minFootprint)
        : this.fits(space.w * space.l * space.h, shape.w * shape.l * shape.h);
    const count = Math.min(remaining, maxCount);
    if (!count) return;

    let bestHeight = Infinity;
    let bestCapacity = 0;
    let bestFirst = 0;
    let rowTurn: Package.BoxOrientation | undefined;
    let rowLength = 0;
    let stripWidth = 0;
    for (const t of turns) {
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

        rowTurn = t;
        rowLength = rows;
        stripWidth = usedWidth;
        bestHeight = t.h;
        bestCapacity = capacity;
        bestFirst = first;
      }
    }

    if (count >= 4 && bestHeight > minHeight) {
      let wheel: Wheel | undefined;
      for (const t of turns) {
        if (t.w <= t.l || t.h >= bestHeight) continue;
        const side = t.w + t.l;
        const columns = this.fits(space.w, side);
        const perLevel = 4 * columns * this.fits(space.l, side);
        if (!perLevel) continue;
        const levels = Math.ceil(count / perLevel);
        const height = levels * t.h;
        if (levels <= this.fits(space.h, t.h) && height < bestHeight) {
          wheel = { x: space.x, y: space.y, z: space.z, ...t, group, count, columns, perLevel };
          bestHeight = height;
        }
      }
      if (wheel) return [wheel];
    }
    if (!rowTurn) return;

    const { w, h, l } = rowTurn;
    const grids: Grid[] = [];
    const addRows = (
      x: number,
      width: number,
      length: number,
      n: number,
      perColumn: number,
    ): void => {
      if (!n) return;
      const nx = Math.floor(n / perColumn);
      const tail = n % perColumn;
      const base = { x, y: space.y, z: space.z, w: width, h, l: length, group, ny: 1 };
      if (nx) grids.push({ ...base, nx, nz: perColumn });
      if (tail) grids.push({ ...base, x: x + nx * width, nx: 1, nz: tail });
    };
    addRows(space.x, w, l, Math.min(count, bestFirst), rowLength);
    addRows(
      space.x + stripWidth,
      l,
      w,
      Math.max(0, count - bestFirst),
      Math.min(count, this.fits(space.l, w)),
    );
    return grids;
  }

  private chooseGrid(
    space: Package.Space,
    stock: Stock[],
    plan: Plan,
    start?: Start,
  ): Grid | undefined {
    let bestVolume = 0;
    let bestHeight = Infinity;
    let bestTurn: Package.BoxOrientation | undefined;
    let bestGroup = 0;
    let bestX = 0;
    let bestY = 0;
    let bestZ = 0;
    const short = Math.min(space.w, space.l, space.h);
    const long = Math.max(space.w, space.l, space.h);
    const middle = Math.max(
      Math.min(space.w, space.l),
      Math.min(Math.max(space.w, space.l), space.h),
    );

    for (const group of start ? [start.group] : plan.active) {
      const item = stock[group];
      const count = plan.remaining[group];
      if (count * item.volume < bestVolume) continue;
      if (
        !this.fits(short, item.sides[0]) ||
        !this.fits(middle, item.sides[1]) ||
        !this.fits(long, item.sides[2])
      )
        continue;
      for (const turn of start ? [start.turn] : item.turns) {
        const cols = Math.min(count, this.fits(space.w, turn.w));
        if (!cols) continue;
        const rows = Math.min(count, this.fits(space.l, turn.l));
        if (!rows) continue;
        const levels = this.fits(space.h, turn.h);
        if (!levels) continue;
        const orders = cols * rows <= count ? 1 : 2;
        for (let order = 0; order < orders; order++) {
          const nx = order === 0 ? cols : Math.floor(count / rows);
          const nz = order === 0 ? Math.min(rows, Math.floor(count / cols)) : rows;
          const ny = Math.min(levels, Math.floor(count / (nx * nz)));
          const volume = nx * ny * nz * item.volume;
          const height = ny * turn.h;
          if (volume > bestVolume || (volume === bestVolume && height < bestHeight)) {
            bestVolume = volume;
            bestHeight = height;
            bestTurn = turn;
            bestGroup = group;
            bestX = nx;
            bestY = ny;
            bestZ = nz;
          }
        }
      }
    }
    if (!bestTurn) return;
    return {
      x: space.x,
      y: space.y,
      z: space.z,
      ...bestTurn,
      group: bestGroup,
      nx: bestX,
      ny: bestY,
      nz: bestZ,
    };
  }

  private fits(span: number, size: number): number {
    const ratio = span / size;
    return Math.floor(ratio + 4 * Number.EPSILON * ratio);
  }
}
