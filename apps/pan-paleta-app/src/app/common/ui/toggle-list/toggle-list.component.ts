import { Component, input, output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatDivider, MatList, MatListItem, MatListItemIcon } from '@angular/material/list';
import { MAT_SLIDE_TOGGLE_DEFAULT_OPTIONS, MatSlideToggle } from '@angular/material/slide-toggle';
import type { ToggleListItemData } from '@app/common/types';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'pal-toggle-list',
  templateUrl: './toggle-list.component.html',
  styleUrl: './toggle-list.component.scss',
  imports: [
    MatIcon,
    MatList,
    MatListItem,
    MatListItemIcon,
    MatSlideToggle,
    MatDivider,
    TranslocoPipe,
  ],
  providers: [
    {
      provide: MAT_SLIDE_TOGGLE_DEFAULT_OPTIONS,
      useValue: { disableToggleValue: true },
    },
  ],
})
export class ToggleListComponent<V> {
  readonly list = input.required<ToggleListItemData<V>[]>();
  readonly currentValue = input.required<V>();
  readonly selectEvent = output<V>();

  protected emitSelectEvent(value: V): void {
    this.selectEvent.emit(value);
  }
}
