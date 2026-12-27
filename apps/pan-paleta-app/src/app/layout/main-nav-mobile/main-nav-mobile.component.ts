import { Component, model } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import {
  MatListItem,
  MatListItemIcon,
  MatListItemMeta,
  MatListItemTitle,
  MatNavList,
} from '@angular/material/list';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LogoComponent } from '../../common/ui';
import { NAV_LINKS } from '../const';

@Component({
  selector: 'pal-main-nav-mobile',
  templateUrl: './main-nav-mobile.component.html',
  styleUrl: './main-nav-mobile.component.scss',
  imports: [
    MatIcon,
    MatIconButton,
    MatListItem,
    MatListItemIcon,
    MatListItemTitle,
    MatListItemMeta,
    MatDivider,
    MatNavList,
    MatToolbar,
    RouterLink,
    RouterLinkActive,
    LogoComponent,
    TranslocoPipe,
  ],
})
export class MainNavMobileComponent {
  readonly menuStateModel = model<boolean>();
  protected readonly navLinks = NAV_LINKS;

  protected toggleMenuState(): void {
    this.menuStateModel.update((prev) => !prev);
  }
}
