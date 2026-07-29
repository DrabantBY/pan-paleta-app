import { Component, model } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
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
import { NAV_LINKS } from '../const';

@Component({
  selector: 'pal-layout-nav-mobile',
  imports: [
    MatIcon,
    MatIconButton,
    MatListItem,
    MatListItemIcon,
    MatListItemTitle,
    MatListItemMeta,
    MatNavList,
    MatToolbar,
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './pal-layout-nav-mobile.html',
  styleUrl: './pal-layout-nav-mobile.scss',
})
export class PalLayoutNavMobile {
  readonly menuStateModel = model<boolean>();
  protected readonly navLinks = NAV_LINKS;

  protected toggleMenuState(): void {
    this.menuStateModel.update((prev) => !prev);
  }
}
