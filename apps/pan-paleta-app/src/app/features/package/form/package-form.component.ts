import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { Component, signal } from '@angular/core';
import { applyEach, FormField, form } from '@angular/forms/signals';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import type { Package } from '../types';
import {
  BoxFormFieldComponent,
  PalletFormFieldComponent,
  palletFormFieldInitialValue,
  palletFormFieldSchema,
} from '../ui';
import {
  boxFormFieldInitialValue,
  boxFormFieldSchema,
} from '../ui/box-form-field/box-form-field.schema';

@Component({
  selector: 'pal-package-form',
  templateUrl: './package-form.component.html',
  styleUrl: './package-form.component.scss',
  imports: [
    FormField,
    MatButton,
    MatIcon,
    MatIconButton,
    MatFormField,
    MatLabel,
    MatInput,
    CdkTextareaAutosize,
    PalletFormFieldComponent,
    BoxFormFieldComponent,
  ],
})
export class PackageFormComponent {
  protected readonly packageInitialModel = signal<Package.FormData>({
    name: '',
    description: '',
    boxes: [],
    pallet: palletFormFieldInitialValue,
  });

  protected readonly packageForm = form(this.packageInitialModel, ({ pallet, boxes }) => {
    palletFormFieldSchema(pallet);
    applyEach(boxes, boxFormFieldSchema);
  });

  protected insertBoxField() {
    this.packageInitialModel.update((prev) => ({
      ...prev,
      boxes: [...prev.boxes, { ...boxFormFieldInitialValue }],
    }));
  }

  protected deleteBoxField(index: number) {
    this.packageInitialModel.update((prev) => ({
      ...prev,
      boxes: prev.boxes.filter((_, i) => i !== index),
    }));
  }
}
