import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  computed,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { NgtsOrbitControls, type NgtsOrbitControlsOptions } from 'angular-three-soba/controls';
import { NgtsBounds, type NgtsBoundsOptions } from 'angular-three-soba/staging';
import { PackageService } from '../../../common/services';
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
  private readonly packageService = inject(PackageService);
  private readonly ngtsBounds = viewChild.required<NgtsBounds>(NgtsBounds);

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

  protected readonly boxes = computed(() => this.packageService.palletState()?.placed ?? []);
  protected readonly pallet = computed(() => this.packageService.palletState()?.pallet);

  constructor() {
    effect(() => {
      requestAnimationFrame(() => {
        this.ngtsBounds().refresh().fit();
      });
    });
  }
}
