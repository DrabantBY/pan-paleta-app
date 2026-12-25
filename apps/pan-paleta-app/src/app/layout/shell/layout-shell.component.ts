import { Component, computed, inject, linkedSignal } from '@angular/core';
import { MatDivider } from '@angular/material/divider';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { BreakpointService } from '@libs/services';
import {
  footerSlotProvider,
  headerSlotProvider,
  headerTitleSlotProvider,
} from '../../common/directives';
import { ThemeStoreService } from '../../common/services';
import { LayoutFooterComponent } from '../footer/layout-footer.component';
import { LayoutHeaderComponent } from '../header/layout-header.component';
import { MainNavLaptopComponent } from '../main-nav-laptop/main-nav-laptop.component';
import { MainNavMobileComponent } from '../main-nav-mobile/main-nav-mobile.component';

@Component({
  selector: 'pal-layout-shell',
  templateUrl: './layout-shell.component.html',
  styleUrl: './layout-shell.component.scss',
  providers: [headerSlotProvider, headerTitleSlotProvider, footerSlotProvider],
  imports: [
    LayoutFooterComponent,
    LayoutHeaderComponent,
    MainNavLaptopComponent,
    MainNavMobileComponent,
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
    MatDivider,
  ],
})
export class LayoutShellComponent {
  protected readonly isMobile = inject(BreakpointService).isMobile;
  protected readonly themeStore = inject(ThemeStoreService);

  protected readonly menuState = linkedSignal({
    source: this.isMobile,
    computation: (prev) => !prev,
  });

  protected readonly mode = computed(() => (this.isMobile() ? 'over' : 'side'));

  constructor() {
    this.themeStore.initThemeState();
  }
}
