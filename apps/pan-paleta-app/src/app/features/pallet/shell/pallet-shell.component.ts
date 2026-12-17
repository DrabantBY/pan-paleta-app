import { Component, inject } from '@angular/core';
import { BreakpointService } from '@libs/services';
import { NgtCanvas } from 'angular-three/dom';
import { PackageStoreService } from '../../../common/services';
import { ReportListComponent } from '../components';
import { SceneGraphComponent } from '../scene-graph/scene-graph.component';

@Component({
  selector: 'pal-pallet-shell',
  templateUrl: './pallet-shell.component.html',
  styleUrl: './pallet-shell.component.scss',
  imports: [NgtCanvas, SceneGraphComponent, ReportListComponent],
})
export class PalletShellComponent {
  private readonly packageStoreService = inject(PackageStoreService);

  protected readonly isLaptop = inject(BreakpointService).isLaptop;

  protected readonly placedBoxes = this.packageStoreService.packageBoxes;
  protected readonly palletData = this.packageStoreService.packagePallet;
  protected readonly remainder = this.packageStoreService.remaindBoxes;
}
