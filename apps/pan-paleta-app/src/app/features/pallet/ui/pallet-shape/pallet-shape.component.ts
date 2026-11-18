import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, input } from '@angular/core';
import { NgtsRoundedBox } from 'angular-three-soba/abstractions';
import type { Package } from '../../../../common/types';

@Component({
  selector: 'pal-pallet-shape',
  templateUrl: './pallet-shape.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [NgtsRoundedBox],
})
export class PalletShapeComponent {
  readonly pallet = input.required<Package.PalletData>();

  protected readonly roundedBoxOptions = computed(() => {
    const { width, height, length: depth } = this.pallet().params;
    return {
      width,
      height,
      depth,
      radius: 0.1,
    };
  });
}
