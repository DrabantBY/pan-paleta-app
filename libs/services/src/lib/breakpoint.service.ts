import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { computed, inject, Service } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

@Service()
export class BreakpointService {
  private readonly breakpointObserver = inject(BreakpointObserver);
  private readonly viewport = toSignal(
    this.breakpointObserver.observe([Breakpoints.XSmall, Breakpoints.Small]),
  );

  readonly isMobile = computed<boolean>(
    () => this.viewport()?.breakpoints[Breakpoints.XSmall] ?? false,
  );
  readonly isTablet = computed<boolean>(() => this.viewport()?.matches ?? false);
  readonly isLaptop = computed<boolean>(() => !this.viewport()?.matches);
}
