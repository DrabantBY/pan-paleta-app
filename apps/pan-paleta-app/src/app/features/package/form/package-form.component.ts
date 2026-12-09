import { Component, computed, inject, injectAsync, signal } from '@angular/core';
import { type FieldTree, FormField, FormRoot, form } from '@angular/forms/signals';
import { MatFabButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { MatError } from '@angular/material/input';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { PackageStoreService } from '../../../common/services';
import type { Package } from '../../../common/types';
import {
  ConfirmDialogComponent,
  FormActionComponent,
  InputFieldIndentComponent,
  InputFieldStringComponent,
} from '../../../common/ui';
import { randomHexColor } from '../../../common/utils';
import {
  BoxFormFieldComponent,
  boxFormFieldInitialValue,
  PalletFormFieldComponent,
} from '../components';
import { PackageService } from '../services';
import { packageFormInitialValue, packageFormSchema } from './package-form.schema';

@Component({
  selector: 'pal-package-form',
  templateUrl: './package-form.component.html',
  styleUrl: './package-form.component.scss',
  providers: [PackageService],
  imports: [
    FormField,
    FormRoot,
    MatFabButton,
    MatIcon,
    MatDivider,
    PalletFormFieldComponent,
    BoxFormFieldComponent,
    InputFieldIndentComponent,
    InputFieldStringComponent,
    FormActionComponent,
    MatError,
  ],
})
export class PackageFormComponent {
  private readonly dialog = inject(MatDialog);
  private readonly router = inject(Router);
  private readonly lazyPackageService = injectAsync(() =>
    import('../services').then((s) => s.PackageService),
  );
  private readonly packageStoreService = inject(PackageStoreService);

  protected readonly packageInitialModel = signal<Package.FormData>(packageFormInitialValue);

  protected readonly packageForm = form(this.packageInitialModel, packageFormSchema, {
    submission: {
      action: this.submitForm.bind(this),
    },
  });

  protected readonly disableReset = computed(() => !this.packageForm().dirty());

  protected insertBoxField(): void {
    this.packageInitialModel.update((prev) => ({
      ...prev,
      boxes: [
        ...prev.boxes,
        {
          ...boxFormFieldInitialValue,
          color: randomHexColor(),
        },
      ],
    }));
  }

  protected async deleteBoxField(index: number): Promise<void> {
    const confirmed = await this.openDialog();

    if (!confirmed) return;

    this.packageInitialModel.update((prev) => ({
      ...prev,
      boxes: prev.boxes.filter((_, i) => i !== index),
    }));
  }

  protected async deleteBoxFields(): Promise<void> {
    const confirmed = await this.openDialog();

    if (!confirmed) return;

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

  protected resetBoxField(index: number): void {
    const controlField = this.packageForm.boxes[index]();
    controlField.controlValue.update((prev) => ({ ...prev, ...boxFormFieldInitialValue }));
    controlField.reset();
  }

  protected resetForm(event: Event): void {
    event.preventDefault();
    this.packageForm().reset(packageFormInitialValue);
  }

  private async submitForm(form: FieldTree<Package.FormData>): Promise<void> {
    const packageService = await this.lazyPackageService();
    const data = packageService.calculate(form().value());
    this.packageStoreService.setPalletStore(data);
    this.router.navigate(['/pallet']);
  }

  private async openDialog(): Promise<boolean> {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Warning',
        message: 'Are you sure you want to confirm deletion?',
      },
    });

    return firstValueFrom(dialogRef.afterClosed());
  }
}
