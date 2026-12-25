import { NgTemplateOutlet } from '@angular/common';
import { Component, contentChild, inject, model, TemplateRef } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { BreakpointService } from '@libs/services';
import { HEADER_SLOT, HEADER_TITLE_SLOT } from '../../common/directives';
import { LogoComponent } from '../../common/ui';

@Component({
  selector: 'pal-layout-header',
  templateUrl: './layout-header.component.html',
  styleUrl: './layout-header.component.scss',
  imports: [MatToolbar, MatIconButton, MatIcon, LogoComponent, NgTemplateOutlet],
})
export class LayoutHeaderComponent {
  protected readonly isMobile = inject(BreakpointService).isMobile;
  protected readonly slot = inject(HEADER_SLOT).asReadonly();
  protected readonly title = inject(HEADER_TITLE_SLOT).asReadonly();
  protected readonly slotRight = contentChild('slotRight', { read: TemplateRef });

  readonly menuStateModel = model<boolean>();

  protected toggleMenuState(): void {
    this.menuStateModel.update((prev) => !prev);
  }
}
