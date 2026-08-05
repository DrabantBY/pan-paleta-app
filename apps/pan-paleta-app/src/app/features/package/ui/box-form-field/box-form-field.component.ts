import { Component, input, output } from '@angular/core';
import { type FieldTree, FormField } from '@angular/forms/signals';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatFormField, MatInput, MatLabel, MatSuffix } from '@angular/material/input';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';

import type { Package } from '../../types';

@Component({
  selector: 'pal-box-form-field',
  templateUrl: './box-form-field.component.html',
  styleUrl: './box-form-field.component.scss',
  imports: [
    FormField,
    MatFormField,
    MatLabel,
    MatInput,
    MatSuffix,
    MatRadioGroup,
    MatRadioButton,
    MatIconButton,
    MatIcon,
  ],
})
export class BoxFormFieldComponent {
  readonly formValue = input.required<FieldTree<Package.Box>>();
  readonly deleteEvent = output<void>();

  protected emitDeleteEvent(): void {
    this.deleteEvent.emit();
  }
}
