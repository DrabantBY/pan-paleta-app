import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { NgtsOrbitControls, type NgtsOrbitControlsOptions } from 'angular-three-soba/controls';

import { BoxShapeComponent } from '../ui/box-shape/box-shape.component';

@Component({
  selector: 'pal-scene-graph',
  templateUrl: './scene-graph.component.html',
  styleUrl: './scene-graph.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [BoxShapeComponent, NgtsOrbitControls],
})
export class SceneGraphComponent {
  protected readonly boxData = {
    name: '',
    description: '',
    color: '#5a64ff',
    params: {
      length: 2,
      height: 4,
      width: 6,
      weight: 4,
      amount: 1,
    },
  };

  protected readonly orbitControlOptions: Partial<NgtsOrbitControlsOptions> = {
    maxPolarAngle: Math.PI / 2,
  };

  protected readonly intensity = { intensity: 0.5 };
}
