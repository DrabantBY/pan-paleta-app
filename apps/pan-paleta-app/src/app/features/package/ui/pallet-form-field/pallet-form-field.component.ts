import { Component, computed, input } from '@angular/core';
import { type FieldTree, FormField } from '@angular/forms/signals';
import { MatFormField, MatInput, MatLabel, MatSuffix } from '@angular/material/input';
import { MatOption, MatSelect, type MatSelectChange } from '@angular/material/select';
import { PALLET_SIZE, PALLET_TYPE, type PalletType } from '../../const';
import type { Package } from '../../types';

@Component({
  selector: 'pal-pallet-form-field',
  templateUrl: './pallet-form-field.component.html',
  styleUrl: './pallet-form-field.component.scss',
  imports: [FormField, MatFormField, MatLabel, MatInput, MatSuffix, MatSelect, MatOption],
})
export class PalletFormFieldComponent {
  protected readonly PACKAGE_TYPES = Object.values(PALLET_TYPE);
  readonly formValue = input.required<FieldTree<Package.Pallet>>();

  protected changePallet({ value }: MatSelectChange<PalletType>): void {
    console.log(value);
    // this.formValue.update((prev) => ({
    //   ...prev,
    //   ...PALLET_SIZE[value],
    // }));
  }
}
