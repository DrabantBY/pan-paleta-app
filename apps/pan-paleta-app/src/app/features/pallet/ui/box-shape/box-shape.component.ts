import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, input } from '@angular/core';
import { NgtsRoundedBox } from 'angular-three-soba/abstractions';
import type { Package } from '../../../../common/types';

@Component({
  selector: 'pal-box-shape',
  templateUrl: './box-shape.component.html',
  styleUrl: './box-shape.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [NgtsRoundedBox],
})
export class BoxShapeComponent {
  readonly box = input.required<Package.Box>();

  protected readonly roundedBoxOptions = computed(() => {
    const { width, height, length: depth } = this.box().params;
    return { width, height, depth, radius: 0.1 };
  });
}
