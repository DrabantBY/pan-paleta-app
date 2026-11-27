import { Component, input } from '@angular/core';
import { type FieldTree, FormField } from '@angular/forms/signals';
import type { Package } from '../../../../common/types';
import {
  InputFieldColorComponent,
  InputFieldIndentComponent,
  InputFieldStringComponent,
} from '../../../../common/ui';
import { ParamsFormFieldComponent } from '../params-form-field/params-form-field.component';

@Component({
  selector: 'pal-box-form-field',
  templateUrl: './box-form-field.component.html',
  styleUrl: './box-form-field.component.scss',
  imports: [
    FormField,
    InputFieldStringComponent,
    InputFieldIndentComponent,
    InputFieldColorComponent,
    ParamsFormFieldComponent,
  ],
})
export class BoxFormFieldComponent {
  readonly formValue = input.required<FieldTree<Package.BoxData>>();
}
