import { Component, input } from '@angular/core';
import { type FieldTree, FormField } from '@angular/forms/signals';
import { MatFormField, MatLabel } from '@angular/material/input';
import { MatOption, MatSelect, type MatSelectChange } from '@angular/material/select';
import { PALLET_TYPE, type PalletType } from '../../../../common/const';
import type { Package } from '../../../../common/types';
import { InputFieldNumberComponent } from '../../../../common/ui';
import { PALLET_SIZE } from '../../const';
import { ParamsFormFieldComponent } from '../params-form-field/params-form-field.component';

@Component({
  selector: 'pal-pallet-form-field',
  templateUrl: './pallet-form-field.component.html',
  styleUrl: './pallet-form-field.component.scss',
  imports: [
    FormField,
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    ParamsFormFieldComponent,
    InputFieldNumberComponent,
  ],
})
export class PalletFormFieldComponent {
  protected readonly PACKAGE_TYPES = Object.values(PALLET_TYPE);

  readonly formValue = input.required<FieldTree<Package.Pallet>>();

  protected changePalletType({ value }: MatSelectChange<PalletType>): void {
    this.formValue()().value.update((prev) => ({
      ...prev,
      params: { ...prev.params, ...PALLET_SIZE[value] },
    }));
  }
}
