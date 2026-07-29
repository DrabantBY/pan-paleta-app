import { Component, computed, inject, linkedSignal } from '@angular/core';
import { MatDrawer, MatDrawerContainer, MatDrawerContent } from '@angular/material/sidenav';
import { BreakpointService } from '@libs/services';
import { PalLayoutFooter } from '../footer/pal-layout-footer';
import { PalLayoutHeader } from '../header/pal-layout-header';
import { PalLayoutNavLaptop } from '../nav-laptop/pal-layout-nav-laptop';
import { PalLayoutNavMobile } from '../nav-mobile/pal-layout-nav-mobile';

@Component({
  selector: 'pal-layout-shell',
  imports: [
    MatDrawer,
    MatDrawerContainer,
    MatDrawerContent,
    PalLayoutFooter,
    PalLayoutHeader,
    PalLayoutNavLaptop,
    PalLayoutNavMobile,
  ],
  templateUrl: './pal-layout-shell.html',
  styleUrl: './pal-layout-shell.scss',
})
export class PalLayoutShell {
  protected readonly isMobile = inject(BreakpointService).isMobile;

  protected readonly menuState = linkedSignal({
    source: this.isMobile,
    computation: (prev) => !prev,
  });

  protected readonly mode = computed(() => (this.isMobile() ? 'over' : 'side'));
}
