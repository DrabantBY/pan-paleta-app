import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { NgtsOrbitControls, type NgtsOrbitControlsOptions } from 'angular-three-soba/controls';
import { NgtsBounds, type NgtsBoundsOptions } from 'angular-three-soba/staging';
import {  PackageStoreService } from '../../../common/services';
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
  private readonly packageStoreService = inject(PackageStoreService);
  private readonly ngtsBounds = viewChild<NgtsBounds>(NgtsBounds);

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

  protected readonly boxes = this.packageStoreService.packageBoxes;
  protected readonly pallet = this.packageStoreService.packagePallet;

  constructor() {
    effect(() => {
      requestAnimationFrame(() => {
        this.ngtsBounds()?.refresh().fit();
      });
    });
  }
}
