import { Component } from '@angular/core';
import { NgtCanvas } from 'angular-three/dom';
import { SceneGraphComponent } from '../scene-graph/scene-graph.component';

@Component({
  selector: 'pal-pallet-shell',
  templateUrl: './pallet-shell.component.html',
  styleUrl: './pallet-shell.component.scss',

  imports: [NgtCanvas, SceneGraphComponent],
})
export class PalletShellComponent {}
