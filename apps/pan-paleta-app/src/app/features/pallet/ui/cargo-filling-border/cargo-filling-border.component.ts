import { Component, CUSTOM_ELEMENTS_SCHEMA, input } from '@angular/core';

import { NgtsLine, type NgtsLineOptions } from 'angular-three-soba/abstractions';
import type { Package } from '../../../../common/types';

@Component({
  selector: 'pal-cargo-filling-border',
  templateUrl: './cargo-filling-border.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [NgtsLine],
})
export class CargoFillingBorderComponent {
  readonly color = input.required<Partial<NgtsLineOptions>, string>({
    transform: (color) => ({ color, dashed: true }),
  });
  readonly pointsData = input.required<[number, number, number][][], Package.PalletData>({
    transform: ({ cargoHeight, params }) => [
      [
        [-params.width / 2, 0, -params.length / 2],
        [-params.width / 2, cargoHeight, -params.length / 2],
      ],

      [
        [-params.width / 2, 0, params.length / 2],
        [-params.width / 2, cargoHeight, params.length / 2],
      ],

      [
        [params.width / 2, 0, params.length / 2],
        [params.width / 2, cargoHeight, params.length / 2],
      ],

      [
        [params.width / 2, 0, -params.length / 2],
        [params.width / 2, cargoHeight, -params.length / 2],
      ],

      [
        [-params.width / 2, cargoHeight, -params.length / 2],
        [-params.width / 2, cargoHeight, params.length / 2],
      ],

      [
        [-params.width / 2, cargoHeight, -params.length / 2],
        [params.width / 2, cargoHeight, -params.length / 2],
      ],

      [
        [params.width / 2, cargoHeight, params.length / 2],
        [-params.width / 2, cargoHeight, params.length / 2],
      ],

      [
        [params.width / 2, cargoHeight, params.length / 2],
        [params.width / 2, cargoHeight, -params.length / 2],
      ],

      [
        [params.width / 2, cargoHeight, params.length / 2],
        [-params.width / 2, cargoHeight, -params.length / 2],
      ],

      [
        [params.width / 2, cargoHeight, -params.length / 2],
        [-params.width / 2, cargoHeight, params.length / 2],
      ],
    ],
  });
}
