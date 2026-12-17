import { Component } from '@angular/core';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LogoComponent } from '../../common/ui';
import { NAV_LINKS } from '../const';
import { SettingsMenuComponent } from '../settings-menu/settings-menu.component';

@Component({
  selector: 'pal-main-nav-laptop',
  templateUrl: './main-nav-laptop.component.html',
  styleUrl: './main-nav-laptop.component.scss',
  imports: [
    MatIcon,
    MatToolbar,
    RouterLink,
    RouterLinkActive,
    MatDivider,
    LogoComponent,
    SettingsMenuComponent,
  ],
})
export class MainNavLaptopComponent {
  protected readonly navLinks = NAV_LINKS;
}
