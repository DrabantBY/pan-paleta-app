import { Component, input } from '@angular/core';
import { type FieldTree, FormField } from '@angular/forms/signals';
import { InputFieldNumberComponent } from '../../../../common/ui';
import type { Package } from '../../types';

@Component({
  selector: 'pal-params-form-field',
  templateUrl: './params-form-field.component.html',
  styleUrl: './params-form-field.component.scss',
  imports: [InputFieldNumberComponent, FormField],
})
export class ParamsFormFieldComponent {
  protected readonly fields: Array<keyof Package.Params> = [
    'amount',
    'length',
    'width',
    'height',
    'weight',
  ];

  readonly formValue = input.required<FieldTree<Package.Params>>();
}
