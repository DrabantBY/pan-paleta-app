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

export const FOOTER_SLOT = new InjectionToken<TemplateSlot>('footerSlot');

export const footerSlotProvider = {
  provide: FOOTER_SLOT,
  useFactory: () => signal<TemplateRef<unknown> | null>(null),
};

@Directive({
  selector: '[footerSlot]',
})
export class FooterSlotDirective implements OnInit, OnDestroy {
  private readonly footerSlot = inject(FOOTER_SLOT);
  private readonly templateRef = inject(TemplateRef);

  ngOnInit(): void {
    this.footerSlot.set(this.templateRef);
  }

  ngOnDestroy(): void {
    this.footerSlot.set(null);
  }
}
