import { Component, CUSTOM_ELEMENTS_SCHEMA, input } from '@angular/core';
import { NgtsRoundedBox, type NgtsRoundedBoxOptions } from 'angular-three-soba/abstractions';
import { PALLET_SHAPE } from '../../../../common/const';
import type { Package } from '../../../../common/types';

@Component({
  selector: 'pal-pallet-shape',
  templateUrl: './pallet-shape.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [NgtsRoundedBox],
})
export class PalletShapeComponent {
  readonly palletData = input.required<Partial<NgtsRoundedBoxOptions>[], Package.PalletData>({
    transform: ({ type, params }) => PALLET_SHAPE[type] ?? this.buildOwnPalletOptions(params),
  });
  readonly palletColor = input.required<string>();

  private buildOwnPalletOptions({
    width,
    height,
    length: depth,
  }: Package.Params): Partial<NgtsRoundedBoxOptions>[] {
    return [
      {
        width,
        height,
        depth,
        position: [0, -height / 2, 0],
      },
    ];
  }
}
