import { Component } from '@angular/core';
import {
  MatDrawer,
  MatDrawerContainer,
  MatDrawerContent,
} from '@angular/material/sidenav';
import { PalLayoutFooter } from '../footer/pal-layout-footer';
import { PalLayoutHeader } from '../header/pal-layout-header';

@Component({
  selector: 'pal-layout-shell',
  imports: [
    MatDrawer,
    MatDrawerContainer,
    MatDrawerContent,
    PalLayoutFooter,
    PalLayoutHeader,
  ],
  templateUrl: './pal-layout-shell.html',
  styleUrl: './pal-layout-shell.scss',
})
export class PalLayoutShell {}
