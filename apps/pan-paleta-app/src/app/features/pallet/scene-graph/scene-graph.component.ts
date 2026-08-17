import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { extend, NgtArgs } from 'angular-three';
import * as THREE from 'three';

extend(THREE);

@Component({
  selector: 'pal-scene-graph',
  templateUrl: './scene-graph.component.html',
  styleUrl: './scene-graph.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [NgtArgs],
})
export class SceneGraphComponent {}
