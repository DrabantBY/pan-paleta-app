import { Component, input } from '@angular/core';
import { NgtsSegment, NgtsSegments } from 'angular-three-soba/performances';
import type { Package } from '../../../../common/types';

@Component({
  selector: 'pal-cargo-filling-border',
  templateUrl: './cargo-filling-border.component.html',
  imports: [NgtsSegments, NgtsSegment],
})
export class CargoFillingBorderComponent {
  readonly color = input.required<string>();

  readonly pointsData = input.required<
    Array<{ start: [number, number, number]; end: [number, number, number] }>,
    Package.PalletData
  >({
    transform: ({ cargoHeight, params }) => {
      const x = params.width / 2;
      const z = params.length / 2;
      const y = cargoHeight;
      return [
        { start: [-x, 0, -z], end: [-x, y, -z] },
        { start: [-x, 0, z], end: [-x, y, z] },
        { start: [x, 0, z], end: [x, y, z] },
        { start: [x, 0, -z], end: [x, y, -z] },
        { start: [-x, y, -z], end: [-x, y, z] },
        { start: [-x, y, -z], end: [x, y, -z] },
        { start: [x, y, z], end: [-x, y, z] },
        { start: [x, y, z], end: [x, y, -z] },
        { start: [x, y, z], end: [-x, y, -z] },
        { start: [x, y, -z], end: [-x, y, z] },
      ];
    },
  });
}
