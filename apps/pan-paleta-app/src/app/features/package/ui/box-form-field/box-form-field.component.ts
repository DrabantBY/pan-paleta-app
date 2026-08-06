import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { Component, input, output } from '@angular/core';
import { type FieldTree, FormField } from '@angular/forms/signals';
import { MatIconButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { MatFormField, MatInput, MatLabel, MatSuffix } from '@angular/material/input';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { MatTooltip } from '@angular/material/tooltip';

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
    CdkTextareaAutosize,
    MatDivider,
    MatTooltip,
  ],
})
export class BoxFormFieldComponent {
  protected readonly BOX_COLORS = [
    '#ff5540',
    '#02e600',
    '#5a64ff',
    '#cdcd00',
    '#00dddd',
    '#fe00fe',
    '#ff8e36',
    '#8891a5',
    '#944aff',
    '#ff4a8e',
    '#ae8882',
  ];

  readonly formValue = input.required<FieldTree<Package.Box>>();
  readonly deleteEvent = output<void>();

  protected emitDeleteEvent(): void {
    this.deleteEvent.emit();
  }
}
