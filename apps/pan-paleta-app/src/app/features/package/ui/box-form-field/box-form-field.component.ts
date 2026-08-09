import { Component, input, output } from '@angular/core';
import { type FieldTree, FormField } from '@angular/forms/signals';
import { MatDivider } from '@angular/material/divider';
import {
  DeleteBtnComponent,
  InputFieldIndentComponent,
  InputFieldStringComponent,
  ResetBtnComponent,
  SelectColorFieldComponent,
} from '../../../../common/ui';
import type { Package } from '../../types';
import { ParamsFormFieldComponent } from '../params-form-field/params-form-field.component';
import { boxFormFieldInitialValue } from './box-form-field.schema';

@Component({
  selector: 'pal-box-form-field',
  templateUrl: './box-form-field.component.html',
  styleUrl: './box-form-field.component.scss',
  imports: [
    FormField,
    MatDivider,
    InputFieldStringComponent,
    ParamsFormFieldComponent,
    InputFieldIndentComponent,
    DeleteBtnComponent,
    ResetBtnComponent,
    SelectColorFieldComponent,
  ],
})
export class BoxFormFieldComponent {
  readonly formValue = input.required<FieldTree<Package.Box>>();
  readonly deleteEvent = output<void>();

  protected deleteBox(): void {
    this.deleteEvent.emit();
  }

  protected resetBox(): void {
    this.formValue()().reset({
      ...boxFormFieldInitialValue,
    });
  }
}
