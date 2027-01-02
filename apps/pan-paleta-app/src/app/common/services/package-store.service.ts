import { computed, Service, signal } from '@angular/core';
import { PACKAGE_INITIAL_VALUE, PALLET_INITIAL_VALUE } from '@app/features/package/const';
import type { Package } from '../types';

@Service()
export class PackageStoreService {
  private readonly packageState = signal<Package.Result | null>(null);
  private readonly packageValue = signal<Package.FormData>(PACKAGE_INITIAL_VALUE);

  readonly packageInitial = this.packageValue.asReadonly();
  readonly packagePallet = computed(() => this.packageState()?.pallet ?? PALLET_INITIAL_VALUE);
  readonly packageBoxes = computed(() => this.packageState()?.placed ?? []);
  readonly remaindBoxes = computed(() => this.packageState()?.unplaced ?? []);

  setPackageState(data: Package.Result): void {
    this.packageState.set(data);
  }

  setPackageValue(data: Package.FormData): void {
    this.packageValue.set(data);
  }
}
