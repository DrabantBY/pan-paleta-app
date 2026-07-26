import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'pal-layout-nav',
  imports: [MatIcon, RouterLink, RouterLinkActive],
  templateUrl: './pal-layout-nav.html',
  styleUrl: './pal-layout-nav.scss',
})
export class PalLayoutNav {}
