import { Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { BreakpointService } from '@libs/services';
import { NgtCanvas } from 'angular-three/dom';
import { HeaderSlotDirective, HeaderTitleSlotDirective } from '../../../common/directives';
import { PackageStoreService } from '../../../common/services';
import { ReportListComponent, ReportSheetComponent } from '../components';
import { SceneGraphComponent } from '../scene-graph/scene-graph.component';

@Component({
  selector: 'pal-pallet-shell',
  templateUrl: './pallet-shell.component.html',
  styleUrl: './pallet-shell.component.scss',
  imports: [
    NgtCanvas,
    HeaderSlotDirective,
    SceneGraphComponent,
    ReportListComponent,
    ReportSheetComponent,
    HeaderTitleSlotDirective,
    TranslocoPipe,
  ],
})
export class PalletShellComponent {
  private readonly packageStoreService = inject(PackageStoreService);

  protected readonly isLaptop = inject(BreakpointService).isLaptop;

  protected readonly placedBoxes = this.packageStoreService.packageBoxes;
  protected readonly palletData = this.packageStoreService.packagePallet;
  protected readonly remainder = this.packageStoreService.remaindBoxes;
}
