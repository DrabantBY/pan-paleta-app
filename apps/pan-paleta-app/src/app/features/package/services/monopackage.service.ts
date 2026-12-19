import { Service } from '@angular/core';
import { TOL } from '../../../common/const';
import type { Package } from '../../../common/types';

type Step = { size: number; count: number };
type Fill<T> = Step & { part?: T; prev?: Fill<T> };
type Layer = Step & { l: number };
type Column = Step & { stack: Fill<Layer> };
type Row = Fill<Column>;
type Score = { groups: number; count: number };
type Plan = Score & { rows: Row[]; width: number };

@Service({ autoProvided: false })
export class MonoPackageService {
  calculate({ pallet, boxes }: Package.FormData): Package.Result {
    const { width, length } = pallet.params;
    const along = this.plan(boxes, width, length, pallet.cargoHeight);
    const across = width === length ? along : this.plan(boxes, length, width, pallet.cargoHeight);
    const swap = (this.compare(across, along) || along.height - across.height) > 0;
    const { rows } = swap ? across : along;
    const result: Package.Result = { pallet, placed: [], unplaced: [] };
    let x = 0;

    for (let i = 0; i < boxes.length; i++) {
      const box = boxes[i];
      for (let row = rows[i]; row.prev; row = row.prev) {
        const { size: w, stack } = row.part!;
        let units = row.count - row.prev.count;
        let y = 0;

        const layers: Layer[] = [];
        for (let s = stack; s.prev; s = s.prev) layers.push(s.part!);
        layers.sort((a, b) => b.count * b.l - a.count * a.l);
        for (const { size: h, l, count: nz } of layers) {
          const n = Math.min(units, nz);
          for (let j = 0; j < n; j++) {
            const z = j * l;
            result.placed.push({
              ...box,
              x: swap ? z : x,
              y,
              z: swap ? x : z,
              w: swap ? l : w,
              h,
              l: swap ? w : l,
            });
          }
          y += h;
          units -= n;
          if (!units) break;
        }
        x += w;
      }
      for (let n = rows[i].count; n < box.params.amount; n++) {
        result.unplaced.push({ ...box, params: { ...box.params, amount: 1 } });
      }
    }
    return result;
  }

  private plan(boxes: Package.BoxData[], width: number, length: number, height: number) {
    const heights = new Set([0]);
    const options = boxes.map(({ params: { width: x, length: z, height: y, amount } }) => {
      const columns: { w: number; stacks: Fill<Layer>[] }[] = [];
      const layer = (l: number, size: number) => {
        const count = Math.min(amount, Math.floor((length / l) * TOL));
        return { l, size, count };
      };
      const addColumn = (w: number, a: number, b: number) => {
        if (w > width && (width / w) * TOL < 1) return;
        const layers = a === b ? [layer(a, b)] : [layer(a, b), layer(b, a)];
        const stacks = this.fills(height, amount, layers);
        for (const stack of stacks) heights.add(stack.size);
        columns.push({ w, stacks });
      };
      addColumn(x, z, y);
      if (z !== x) addColumn(z, x, y);
      if (y !== x && y !== z) addColumn(y, x, z);
      return columns;
    });

    const pack = (limit: number): Plan => {
      let plans: Plan[] = [{ rows: [], width: 0, groups: 0, count: 0 }];
      for (let i = 0; i < boxes.length; i++) {
        const columns = options[i].map(({ w, stacks }) => {
          const stack = stacks.findLast((s) => s.size <= limit)!;
          return { size: w, count: stack.count, stack };
        });
        const rows = this.fills(width, boxes[i].params.amount, columns);
        const next = new Map<number, Plan>();
        for (const row of rows) {
          for (const plan of plans) {
            const used = plan.width + row.size;
            if (used > width && (width / used) * TOL < 1) break;
            const groups = plan.groups + Number(row.count > 0);
            const count = plan.count + row.count;
            const old = next.get(used);
            if (old && this.compare({ groups, count }, old) <= 0) continue;
            next.set(used, { width: used, groups, count, rows: [...plan.rows, row] });
          }
        }

        plans = [];
        for (const plan of [...next.values()].sort((a, b) => a.width - b.width)) {
          if (!plans.length || this.compare(plan, plans[plans.length - 1]) > 0) plans.push(plan);
        }
      }
      return plans[plans.length - 1];
    };

    const levels = [...heights].sort((a, b) => a - b);
    let lo = 0;
    let hi = levels.length - 1;
    let best = pack(levels[hi]);
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      const candidate = pack(levels[mid]);
      if (this.compare(best, candidate) > 0) {
        lo = mid + 1;
      } else {
        best = candidate;
        hi = mid;
      }
    }
    return { ...best, height: levels[hi] };
  }

  private compare(a: Score, b: Score): number {
    return a.groups - b.groups || a.count - b.count;
  }

  private fills<T extends Step>(limit: number, amount: number, choices: T[]): Fill<T>[] {
    const fills: Fill<T>[] = [{ size: 0, count: 0 }];
    for (let count = 1; count <= amount; count++) {
      let best: Fill<T> | undefined;
      for (const choice of choices) {
        if (!choice.count) continue;
        const prev = fills[Math.max(0, count - choice.count)];
        const size = prev.size + choice.size;
        if ((best && size >= best.size) || (size > limit && (limit / size) * TOL < 1)) continue;
        best = { size, count, part: choice, prev };
      }
      if (!best) break;
      fills.push(best);
    }
    return fills.filter((f, i) => f.size !== fills[i + 1]?.size);
  }
}
