import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, input } from '@angular/core';
import { NgtArgs } from 'angular-three';
import { NgtsEdges } from 'angular-three-soba/abstractions';
import type { Package } from '../../../../common/types';

@Component({
  selector: 'pal-box-shape',
  templateUrl: './box-shape.component.html',
  styleUrl: './box-shape.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [NgtArgs, NgtsEdges],
})
export class BoxShapeComponent {
  readonly box = input.required<Package.Box>();

  protected readonly boxGeometry = computed(() => {
    const { width, height, length } = this.box().params;
    return [width, height, length];
  });
}
