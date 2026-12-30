import { Service } from '@angular/core';
import { TOL } from '@app/common/const';
import type { Package } from '@app/common/types';

type Step = { size: number; count: number };
type Fill<T> = Step & ({ prev?: never; part?: never } | { prev: Fill<T>; part: T });
type Layer = Step & { length: number };
type Column = Step & { stack: Fill<Layer> };
type Row = Fill<Column>;
type BoxOptions = { amount: number; columns: { width: number; stacks: Fill<Layer>[] }[] };
type Score = { groups: number; count: number };
type Plan = Score & { rows: Row[]; width: number };

@Service({ autoProvided: false })
export class MonoPackageService {
  calculate({ pallet, boxes }: Package.FormData): Package.Result {
    const { width, length } = pallet.params;
    const along = this.plan(boxes, width, length, pallet.cargoHeight);
    const across = width === length ? along : this.plan(boxes, length, width, pallet.cargoHeight);
    const score = this.compare(across, along);
    const swapAxes = score > 0 || (score === 0 && across.height < along.height);
    const { rows } = swapAxes ? across : along;
    const result: Package.Result = { pallet, placed: [], unplaced: [] };
    let x = 0;

    for (let i = 0; i < boxes.length; i++) {
      const row = rows[i];
      const box = boxes[i];
      x = this.placeRow(box, row, x, swapAxes, result.placed);
      for (let n = row.count; n < box.params.amount; n++) {
        result.unplaced.push({ ...box, params: { ...box.params, amount: 1 } });
      }
    }
    return result;
  }

  private plan(boxes: Package.BoxData[], width: number, length: number, height: number) {
    const { options, levels } = this.prepareOptions(boxes, width, length, height);
    let low = 0;
    let high = levels.length - 1;
    let best = this.pack(options, width, levels[high]);

    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      const candidate = this.pack(options, width, levels[mid]);

      if (this.compare(candidate, best) < 0) {
        low = mid + 1;
      } else {
        best = candidate;
        high = mid;
      }
    }
    return { ...best, height: levels[high] };
  }

  private prepareOptions(boxes: Package.BoxData[], width: number, length: number, height: number) {
    const heights = new Set([0]);
    const options: BoxOptions[] = [];

    for (const { params } of boxes) {
      const { width: w, length: l, height: h, amount } = params;
      const columns: BoxOptions['columns'] = [];
      const makeLayer = (boxLength: number, boxHeight: number): Layer => ({
        length: boxLength,
        size: boxHeight,
        count: Math.min(amount, Math.floor((length / boxLength) * TOL)),
      });

      const orientations = [[w, l, h]];
      if (l !== w) orientations.push([l, w, h]);
      if (h !== w && h !== l) orientations.push([h, w, l]);

      for (const [columnWidth, depth, layerHeight] of orientations) {
        if (this.exceedsLimit(columnWidth, width)) continue;
        const layers = [makeLayer(depth, layerHeight)];
        if (depth !== layerHeight) layers.push(makeLayer(layerHeight, depth));
        const stacks = this.fills(height, amount, layers);
        for (const stack of stacks) heights.add(stack.size);
        columns.push({ width: columnWidth, stacks });
      }
      options.push({ amount, columns });
    }

    return { options, levels: [...heights].sort((a, b) => a - b) };
  }

  private pack(options: BoxOptions[], width: number, height: number): Plan {
    let plans: Plan[] = [{ rows: [], width: 0, groups: 0, count: 0 }];

    for (const option of options) {
      const columns: Column[] = [];
      for (const { width: size, stacks } of option.columns) {
        const stack = stacks.findLast((s) => s.size <= height);
        if (stack?.count) columns.push({ size, count: stack.count, stack });
      }
      const rows = this.fills(width, option.amount, columns);
      plans = this.extendPlans(plans, rows, width);
    }
    return plans[plans.length - 1];
  }

  private extendPlans(plans: Plan[], rows: Row[], width: number): Plan[] {
    const byWidth = new Map<number, Plan>();
    for (const row of rows) {
      for (const plan of plans) {
        const used = plan.width + row.size;
        if (this.exceedsLimit(used, width)) break;

        const groups = plan.groups + Number(row.count > 0);
        const count = plan.count + row.count;
        const previous = byWidth.get(used);
        if (previous && this.compare({ groups, count }, previous) <= 0) continue;
        byWidth.set(used, { width: used, groups, count, rows: [...plan.rows, row] });
      }
    }

    const kept: Plan[] = [];
    for (const plan of [...byWidth.values()].sort((a, b) => a.width - b.width)) {
      const last = kept.at(-1);
      if (!last || this.compare(plan, last) > 0) kept.push(plan);
    }
    return kept;
  }

  private compare(a: Score, b: Score): number {
    return a.groups - b.groups || a.count - b.count;
  }

  private exceedsLimit(size: number, limit: number): boolean {
    return size > limit && (limit / size) * TOL < 1;
  }

  private fills<T extends Step>(limit: number, amount: number, choices: T[]): Fill<T>[] {
    const fills: Fill<T>[] = [{ size: 0, count: 0 }];
    for (let count = 1; count <= amount; count++) {
      let best: Fill<T> | undefined;
      for (const choice of choices) {
        if (!choice.count) continue;
        const prev = fills[Math.max(0, count - choice.count)];
        const size = prev.size + choice.size;
        if (best && size >= best.size) continue;
        if (this.exceedsLimit(size, limit)) continue;
        best = { size, count, part: choice, prev };
      }
      if (!best) break;
      fills.push(best);
    }

    return fills.filter((fill, i) => fill.size !== fills[i + 1]?.size);
  }

  private placeRow(
    box: Package.BoxData,
    row: Row,
    startX: number,
    swapAxes: boolean,
    placed: Package.Result['placed'],
  ): number {
    let x = startX;
    for (let current = row; current.prev; current = current.prev) {
      const { size: w, stack } = current.part;
      let remaining = current.count - current.prev.count;
      let y = 0;

      for (const { size: h, length: l, count } of this.getLayers(stack)) {
        const units = Math.min(remaining, count);
        for (let j = 0; j < units; j++) {
          const z = j * l;
          placed.push(
            swapAxes ? { ...box, x: z, y, z: x, w: l, h, l: w } : { ...box, x, y, z, w, h, l },
          );
        }
        remaining -= units;
        if (!remaining) break;
        y += h;
      }
      x += w;
    }
    return x;
  }

  private getLayers(stack: Fill<Layer>): Layer[] {
    const layers: Layer[] = [];
    for (let layer = stack; layer.prev; layer = layer.prev) layers.push(layer.part);
    return layers.sort((a, b) => b.count * b.length - a.count * a.length);
  }
}
