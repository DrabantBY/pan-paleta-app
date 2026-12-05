import { Component, effect, input } from '@angular/core';
import { type FieldTree, FormField } from '@angular/forms/signals';
import type { Package } from '../../../../common/types';
import { InputFieldNumberComponent } from '../../../../common/ui';

@Component({
  selector: 'pal-params-form-field',
  templateUrl: './params-form-field.component.html',
  styleUrl: './params-form-field.component.scss',
  imports: [InputFieldNumberComponent, FormField],
})
export class ParamsFormFieldComponent {
  protected readonly fields: Array<{ name: keyof Package.Params; textSuffix?: string }> = [
    {
      name: 'amount',
    },
    {
      name: 'length',
      textSuffix: 'cm',
    },
    {
      name: 'width',
      textSuffix: 'cm',
    },
    {
      name: 'height',
      textSuffix: 'cm',
    },
    {
      name: 'volume',
      textSuffix: 'm3',
    },
    {
      name: 'weight',
      textSuffix: 'kg',
    },
  ];

  readonly formValue = input.required<FieldTree<Package.Params>>();

  constructor() {
    effect(() => {
      const fieldTree = this.formValue();
      fieldTree
        .volume()
        .controlValue.set(
          (fieldTree.height().value() * fieldTree.width().value() * fieldTree.length().value()) /
            1000000,
        );
    });
  }
}
