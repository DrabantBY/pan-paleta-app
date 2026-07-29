import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_LINKS } from '../const';

@Component({
  selector: 'pal-layout-nav-laptop',
  imports: [MatIcon, MatToolbar, RouterLink, RouterLinkActive],
  templateUrl: './pal-layout-nav-laptop.html',
  styleUrl: './pal-layout-nav-laptop.scss',
})
export class PalLayoutNavLaptop {
  protected readonly navLinks = NAV_LINKS;
}
