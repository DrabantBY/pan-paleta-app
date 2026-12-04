import { Component, CUSTOM_ELEMENTS_SCHEMA, input } from '@angular/core';
import { NgtsInstance, NgtsInstances } from 'angular-three-soba/performances';
import { PALLET_SHAPE } from '../../../../common/const';
import type { InstanceOptions, Package } from '../../../../common/types';

@Component({
  selector: 'pal-pallet-shape',
  templateUrl: './pallet-shape.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [NgtsInstance, NgtsInstances],
})
export class PalletShapeComponent {
  readonly palletColor = input.required<string>();
  readonly palletData = input.required<InstanceOptions[], Package.PalletData>({
    transform: ({ type, params }) => PALLET_SHAPE[type] ?? this.buildOwnPalletOptions(params),
  });

  private buildOwnPalletOptions({ width, height, length }: Package.Params): InstanceOptions[] {
    return [
      {
        position: [0, -height / 2, 0],
        scale: [width, height, length],
      },
    ];
  }
}
