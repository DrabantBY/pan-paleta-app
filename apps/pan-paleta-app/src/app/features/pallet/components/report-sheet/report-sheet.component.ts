import type { TemplateRef } from '@angular/core';
import { Component, inject } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { PackageStoreService } from '../../../../common/services';
import { ReportListComponent } from '../report-list/report-list.component';

@Component({
  selector: 'pal-report-sheet',
  templateUrl: './report-sheet.component.html',
  styleUrl: './report-sheet.component.scss',
  imports: [MatIcon, MatIconButton, ReportListComponent],
})
export class ReportSheetComponent {
  private readonly bottomSheet = inject(MatBottomSheet);
  private readonly packageStoreService = inject(PackageStoreService);

  protected readonly placedBoxes = this.packageStoreService.packageBoxes;
  protected readonly remainder = this.packageStoreService.remaindBoxes;

  protected openBottomSheet(template: TemplateRef<ReportListComponent>): void {
    this.bottomSheet.open(template);
  }
}
