import type { TemplateRef, WritableSignal } from '@angular/core';

export interface InstanceOptions {
  position: [number, number, number];
  scale: [number, number, number];
}

export interface ToggleListItemData<V> {
  label: string;
  icon: string;
  value: V;
  color?: string;
}

export type TemplateSlot = WritableSignal<TemplateRef<unknown> | null>;
