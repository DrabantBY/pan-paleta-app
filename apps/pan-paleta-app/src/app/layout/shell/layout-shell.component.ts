import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, linkedSignal } from '@angular/core';
import { MatDivider } from '@angular/material/divider';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { BreakpointService } from '@libs/services';
import {
  FOOTER_SLOT,
  footerSlotProvider,
  HEADER_SLOT,
  headerSlotProvider,
} from '../../common/directives';
import { LayoutFooterComponent } from '../footer/layout-footer.component';
import { LayoutHeaderComponent } from '../header/layout-header.component';
import { MainNavLaptopComponent } from '../main-nav-laptop/main-nav-laptop.component';
import { MainNavMobileComponent } from '../main-nav-mobile/main-nav-mobile.component';

@Component({
  selector: 'pal-layout-shell',
  templateUrl: './layout-shell.component.html',
  styleUrl: './layout-shell.component.scss',
  providers: [headerSlotProvider, footerSlotProvider],
  imports: [
    LayoutFooterComponent,
    LayoutHeaderComponent,
    MainNavLaptopComponent,
    MainNavMobileComponent,
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
    MatDivider,
    NgTemplateOutlet,
  ],
})
export class LayoutShellComponent {
  protected readonly headerSlotData = inject(HEADER_SLOT).asReadonly();
  protected readonly footerSlotData = inject(FOOTER_SLOT).asReadonly();

  protected readonly isMobile = inject(BreakpointService).isMobile;

  protected readonly menuState = linkedSignal({
    source: this.isMobile,
    computation: (prev) => !prev,
  });

  protected readonly mode = computed(() => (this.isMobile() ? 'over' : 'side'));
}
