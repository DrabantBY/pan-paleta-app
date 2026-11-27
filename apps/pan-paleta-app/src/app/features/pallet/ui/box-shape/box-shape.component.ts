import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, input } from '@angular/core';
import { NgtsRoundedBox } from 'angular-three-soba/abstractions';
import type { Package, Pallet } from '../../../../common/types';

@Component({
  selector: 'pal-box-shape',
  templateUrl: './box-shape.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [NgtsRoundedBox],
})
export class BoxShapeComponent {
  readonly box = input.required<Pallet.Placement>();
  readonly palletParams = input.required<Package.Params>();

  protected readonly roundedBoxOptions = computed(() => {
    const { w: width, h: height, l: depth, x, y, z } = this.box();
    const { width: palletWidth, height: palletHeight, length } = this.palletParams();
    return {
      width,
      height,
      depth,
      radius: 0.5,
      position: [
        x + width / 2 - palletWidth / 2,
        y + height / 2 + palletHeight / 2,
        z + depth / 2 - length / 2,
      ] as const,
    };
  });
}
