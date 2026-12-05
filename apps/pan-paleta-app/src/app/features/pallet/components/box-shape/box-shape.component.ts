import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, input } from '@angular/core';
import type { NgtsRoundedBoxOptions } from 'angular-three-soba/abstractions';
import { NgtsRoundedBox } from 'angular-three-soba/abstractions';
import type { Package, Pallet } from '../../../../common/types';

@Component({
  selector: 'pal-box-shape',
  templateUrl: './box-shape.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [NgtsRoundedBox],
})
export class BoxShapeComponent {
  readonly boxes = input.required<Pallet.Placement[]>();
  readonly pallet = input.required<Package.PalletData>();

  protected readonly boxOptions = computed<
    { options: Partial<NgtsRoundedBoxOptions>; color: string }[]
  >(() => {
    const { width: palletWidth, length: palletLength } = this.pallet().params;

    return this.boxes().map(({ w: width, h: height, l: depth, x, y, z, color }) => ({
      options: {
        width,
        height,
        depth,
        radius: 0.5,
        position: [
          x + width / 2 - palletWidth / 2,
          y + height / 2,
          z + depth / 2 - palletLength / 2,
        ],
      },
      color,
    }));
  });
}
