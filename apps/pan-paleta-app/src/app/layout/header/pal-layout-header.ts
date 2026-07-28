import { Component, inject, model } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar, MatToolbarRow } from '@angular/material/toolbar';
import { BreakpointService } from '@libs/services';

@Component({
  selector: 'pal-layout-header',
  imports: [MatToolbar, MatToolbarRow, MatIconButton, MatIcon],
  templateUrl: './pal-layout-header.html',
  styleUrl: './pal-layout-header.scss',
})
export class PalLayoutHeader {
  protected readonly isMobile = inject(BreakpointService).isMobile;

  readonly menuStateModel = model<boolean>();

  protected toggleMenuState(): void {
    this.menuStateModel.update((prev) => !prev);
  }
}
