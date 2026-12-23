import {
  Directive,
  InjectionToken,
  inject,
  type OnDestroy,
  type OnInit,
  signal,
  TemplateRef,
} from '@angular/core';
import type { TemplateSlot } from '../types';

export const HEADER_TITLE_SLOT = new InjectionToken<TemplateSlot>('headerTitleSlot');

export const headerTitleSlotProvider = {
  provide: HEADER_TITLE_SLOT,
  useFactory: () => signal<TemplateRef<unknown> | null>(null),
};

@Directive({
  selector: '[headerTitleSlot]',
})
export class HeaderTitleSlotDirective implements OnInit, OnDestroy {
  private readonly headerTitleSlot = inject(HEADER_TITLE_SLOT);
  private readonly templateRef = inject(TemplateRef);

  ngOnInit(): void {
    this.headerTitleSlot.set(this.templateRef);
  }

  ngOnDestroy(): void {
    this.headerTitleSlot.set(null);
  }
}
