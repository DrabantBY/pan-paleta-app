import { inject } from '@angular/core';
import type { CanMatchFn } from '@angular/router';
import { BreakpointService } from '@libs/services';

export const matchLaptopGuard: CanMatchFn = () => inject(BreakpointService).isLaptop();
