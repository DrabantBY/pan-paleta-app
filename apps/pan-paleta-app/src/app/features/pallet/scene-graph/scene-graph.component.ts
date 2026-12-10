import { Component, CUSTOM_ELEMENTS_SCHEMA, effect, input, viewChild } from '@angular/core';
import { NgtsOrbitControls, type NgtsOrbitControlsOptions } from 'angular-three-soba/controls';
import { NgtsBounds, type NgtsBoundsOptions } from 'angular-three-soba/staging';
import type { Package } from '../../../common/types';

import {
  BoxShapeComponent,
  CargoFillingBorderComponent,
  PalletShapeComponent,
} from '../components';

@Component({
  selector: 'pal-scene-graph',
  templateUrl: './scene-graph.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    BoxShapeComponent,
    CargoFillingBorderComponent,
    PalletShapeComponent,
    NgtsOrbitControls,
    NgtsBounds,
  ],
})
export class SceneGraphComponent {
  private readonly ngtsBounds = viewChild<NgtsBounds>(NgtsBounds);

  readonly palletData = input.required<Package.PalletData>();
  readonly placedBoxes = input.required<Package.BoxShape[]>();

  protected readonly orbitControlOptions: Partial<NgtsOrbitControlsOptions> = {
    maxPolarAngle: Math.PI / 2,
    makeDefault: true,
  };

  protected readonly boundsOptions: Partial<NgtsBoundsOptions> = {
    fit: true,
    clip: true,
    observe: true,
    maxDuration: 1,
  };

  constructor() {
    effect(() => {
      requestAnimationFrame(() => {
        this.ngtsBounds()?.refresh().fit();
      });
    });
  }
}
