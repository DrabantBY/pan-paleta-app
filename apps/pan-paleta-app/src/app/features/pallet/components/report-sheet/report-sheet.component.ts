import { Component, inject, input, type TemplateRef } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import type { Package } from '../../../../common/types';
import { ReportListComponent } from '../report-list/report-list.component';

@Component({
  selector: 'pal-report-sheet',
  templateUrl: './report-sheet.component.html',
  styleUrl: './report-sheet.component.scss',
  imports: [MatIcon, MatIconButton, ReportListComponent],
})
export class ReportSheetComponent {
  private readonly bottomSheet = inject(MatBottomSheet);

  readonly placedBoxes = input.required<Package.BoxShape[]>();
  readonly remainder = input.required<Package.BoxData[]>();

  protected openBottomSheet(template: TemplateRef<ReportListComponent>): void {
    this.bottomSheet.open(template);
  }
}
