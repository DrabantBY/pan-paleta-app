import { Component, input } from '@angular/core';
import { type FieldTree, FormField } from '@angular/forms/signals';
import { MatFormField, MatLabel } from '@angular/material/input';
import { MatOption, MatSelect, type MatSelectChange } from '@angular/material/select';
import { TranslocoPipe } from '@jsverse/transloco';
import { PALLET_PARAMS, PALLET_TYPE, type PalletType } from '../../../../common/const';
import type { Package } from '../../../../common/types';
import { InputFieldNumberComponent } from '../../../../common/ui';
import { ParamsFormFieldComponent } from '../params-form-field/params-form-field.component';

@Component({
  selector: 'pal-pallet-form-field',
  templateUrl: './pallet-form-field.component.html',
  imports: [
    FormField,
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    ParamsFormFieldComponent,
    InputFieldNumberComponent,
    TranslocoPipe,
  ],
})
export class PalletFormFieldComponent {
  protected readonly PACKAGE_TYPES = Object.values(PALLET_TYPE);

  readonly formValue = input.required<FieldTree<Package.PalletData>>();

  protected changePalletType({ value }: MatSelectChange<PalletType>): void {
    this.formValue()
      .params()
      .value.update((prev) => ({
        ...PALLET_PARAMS[value],
        amount: prev.amount,
      }));
  }
}
