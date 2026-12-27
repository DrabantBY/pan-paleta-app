import { KeyValuePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { MatChip, MatChipLeadingIcon, MatChipSet } from '@angular/material/chips';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import {
  MatList,
  MatListItem,
  MatListItemIcon,
  MatListItemLine,
  MatListItemMeta,
  MatListItemTitle,
} from '@angular/material/list';
import { TranslocoPipe } from '@jsverse/transloco';
import type { Package } from '../../../../common/types';

@Component({
  selector: 'pal-report-list',
  templateUrl: './report-list.component.html',
  styleUrl: './report-list.component.scss',
  imports: [
    MatIcon,
    MatList,
    MatListItem,
    MatListItemTitle,
    MatListItemLine,
    MatListItemIcon,
    MatListItemMeta,
    KeyValuePipe,
    MatDivider,
    MatChip,
    MatChipSet,
    MatChipLeadingIcon,
    TranslocoPipe,
  ],
})
export class ReportListComponent {
  readonly placedBoxes = input.required<Package.BoxShape[]>();
  readonly remainder = input.required<Package.BoxData[]>();

  protected readonly palletBoxes = computed<Partial<Record<string, Package.BoxShape[]>>>(() =>
    Object.groupBy(this.placedBoxes(), ({ color }) => color),
  );
  protected readonly palletTotal = computed<number>(() => this.placedBoxes().length);

  protected readonly remainBoxes = computed<Partial<Record<string, Package.BoxData[]>>>(() =>
    Object.groupBy(this.remainder(), ({ color }) => color),
  );
  protected readonly remainTotal = computed<number>(() => this.remainder().length);
}
