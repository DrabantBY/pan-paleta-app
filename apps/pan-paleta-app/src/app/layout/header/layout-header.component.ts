import { Component, inject, model } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { BreakpointService } from '@libs/services';
import { ColorModeComponent, ColorThemeComponent, LogoComponent } from '../../common/ui';

@Component({
  selector: 'pal-layout-header',
  templateUrl: './layout-header.component.html',
  styleUrl: './layout-header.component.scss',
  imports: [
    MatToolbar,
    MatIconButton,
    MatIcon,
    LogoComponent,
    ColorThemeComponent,
    ColorModeComponent,
  ],
})
export class LayoutHeaderComponent {
  protected readonly isMobile = inject(BreakpointService).isMobile;

  readonly menuStateModel = model<boolean>();

  protected toggleMenuState(): void {
    this.menuStateModel.update((prev) => !prev);
  }
}
