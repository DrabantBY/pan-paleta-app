import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, effect, inject } from '@angular/core';
import { NgtsOrbitControls, type NgtsOrbitControlsOptions } from 'angular-three-soba/controls';
import { NgtsBounds } from 'angular-three-soba/staging';
import { PackageService } from '../../../common/services';
import { BoxShapeComponent, CargoFillingBorderComponent, PalletShapeComponent } from '../ui';

@Component({
  selector: 'pal-scene-graph',
  templateUrl: './scene-graph.component.html',
  styleUrl: './scene-graph.component.scss',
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

  protected readonly boxes = computed(() => this.packageService.palletState()?.placed ?? []);
  protected readonly pallet = computed(() => this.packageService.palletState()?.pallet);

  protected readonly orbitControlOptions: Partial<NgtsOrbitControlsOptions> = {
    maxPolarAngle: Math.PI / 2,
    makeDefault: true,
  };
  constructor() {
    effect(() => {
      console.log(this.packageService.palletState()?.placed);
    });
  }
}
