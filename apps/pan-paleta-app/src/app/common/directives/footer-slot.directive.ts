import {
  Directive,
  InjectionToken,
  inject,
  type OnDestroy,
  type OnInit,
  signal,
  TemplateRef,
  type WritableSignal,
} from '@angular/core';

type FooterSlotType = WritableSignal<TemplateRef<unknown> | null>;

export const FOOTER_SLOT = new InjectionToken<FooterSlotType>('footerSlot');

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
