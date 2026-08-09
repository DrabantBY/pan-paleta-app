import { Component, computed, signal } from '@angular/core';
import { type FieldTree, FormField, FormRoot, form } from '@angular/forms/signals';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatError } from '@angular/material/input';
import {
  DeleteBtnComponent,
  InputFieldIndentComponent,
  InputFieldStringComponent,
  InsertBtnComponent,
  ResetBtnComponent,
} from '../../../common/ui';
import type { Package } from '../types';
import { BoxFormFieldComponent, boxFormFieldInitialValue, PalletFormFieldComponent } from '../ui';
import { packageFormInitialValue, packageFormSchema } from './package-form.schema';

@Component({
  selector: 'pal-package-form',
  templateUrl: './package-form.component.html',
  styleUrl: './package-form.component.scss',
  imports: [
    FormField,
    FormRoot,
    MatFabButton,
    MatIcon,
    PalletFormFieldComponent,
    BoxFormFieldComponent,
    InputFieldIndentComponent,
    InputFieldStringComponent,
    DeleteBtnComponent,
    InsertBtnComponent,
    ResetBtnComponent,
    MatError,
  ],
})
export class PackageFormComponent {
  protected readonly packageInitialModel = signal<Package.FormData>(packageFormInitialValue);

  protected readonly packageForm = form(this.packageInitialModel, packageFormSchema, {
    submission: {
      action: this.submitForm,
    },
  });

  protected readonly disableReset = computed(() => !this.packageForm().dirty());
  protected readonly disableSubmit = computed(() => this.packageForm().invalid());

  protected insertBoxField(): void {
    this.packageInitialModel.update((prev) => ({
      ...prev,
      boxes: [
        ...prev.boxes,
        {
          ...boxFormFieldInitialValue,
        },
      ],
    }));
  }

  protected deleteBoxField(index: number): void {
    this.packageInitialModel.update((prev) => ({
      ...prev,
      boxes: prev.boxes.filter((_, i) => i !== index),
    }));
  }

  protected deleteBoxFields(): void {
    this.packageInitialModel.update((prev) => ({
      ...prev,
      boxes: [],
    }));
  }

  protected resetLayout(): void {
    this.packageForm.description().reset(packageFormInitialValue.description);
    this.packageForm.name().reset(packageFormInitialValue.name);
  }

  protected resetPallet(): void {
    this.packageForm.pallet().reset(packageFormInitialValue.pallet);
  }

  protected resetBoxFields(): void {
    const initialValues = this.packageForm
      .boxes()
      .value()
      .map(() => ({
        ...boxFormFieldInitialValue,
      }));
    this.packageForm.boxes().reset(initialValues);
  }

  protected resetForm(event: Event): void {
    event.preventDefault();
    this.packageForm().reset(packageFormInitialValue);
  }

  private async submitForm(form: FieldTree<Package.FormData>): Promise<void> {
    console.log(form().value());
  }
}
