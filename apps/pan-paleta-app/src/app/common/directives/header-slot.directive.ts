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

type HeaderSlotType = WritableSignal<TemplateRef<unknown> | null>;

export const HEADER_SLOT = new InjectionToken<HeaderSlotType>('headerSlot');

export const headerSlotProvider = {
  provide: HEADER_SLOT,
  useFactory: () => signal<TemplateRef<unknown> | null>(null),
};

@Directive({
  selector: '[headerSlot]',
})
export class HeaderSlotDirective implements OnInit, OnDestroy {
  private readonly headerSlot = inject(HEADER_SLOT);
  private readonly templateRef = inject(TemplateRef);

  ngOnInit(): void {
    this.headerSlot.set(this.templateRef);
  }

  ngOnDestroy(): void {
    this.headerSlot.set(null);
  }
}
