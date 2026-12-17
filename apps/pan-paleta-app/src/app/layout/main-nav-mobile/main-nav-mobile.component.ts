import { Component, model } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import {
  MatActionList,
  MatListItem,
  MatListItemIcon,
  MatListItemMeta,
  MatListItemTitle,
  MatNavList,
} from '@angular/material/list';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LogoComponent } from '../../common/ui';
import { NAV_LINKS } from '../const';
import { SettingsMenuComponent } from '../settings-menu/settings-menu.component';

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
    MatActionList,
    MatToolbar,
    RouterLink,
    RouterLinkActive,
    LogoComponent,
    SettingsMenuComponent,
  ],
})
export class MainNavMobileComponent {
  readonly menuStateModel = model<boolean>();
  protected readonly navLinks = NAV_LINKS;

  protected toggleMenuState(): void {
    this.menuStateModel.update((prev) => !prev);
  }
}
