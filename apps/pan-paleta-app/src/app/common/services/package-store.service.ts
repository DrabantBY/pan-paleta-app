import { computed, Service, signal } from '@angular/core';
import type { Package } from '../types';

@Service()
export class PackageStoreService {
  private readonly store = signal<Package.Result | null>(null);
  readonly packagePallet = computed(() => this.store()?.pallet);
  readonly packageBoxes = computed(() => this.store()?.placed ?? []);

  setPalletStore(data: Package.Result): void {
    this.store.set(data);
  }
}
