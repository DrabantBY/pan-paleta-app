import type { WritableSignal, TemplateRef } from "@angular/core";

export interface InstanceOptions {
  position: [number, number, number];
  scale: [number, number, number];
}


export type TemplateSlot = WritableSignal<TemplateRef<unknown> | null>;
