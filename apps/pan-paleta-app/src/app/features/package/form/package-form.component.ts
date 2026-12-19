import { Component, computed, inject, injectAsync, linkedSignal } from '@angular/core';
import { type FieldTree, FormField, FormRoot, form } from '@angular/forms/signals';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { MatDivider } from '@angular/material/divider';
import { MatError } from '@angular/material/input';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { BOX_INITIAL_VALUE, PACKAGE_INITIAL_VALUE } from '../../../common/const';
import { FooterSlotDirective } from '../../../common/directives';
import { PackageStoreService } from '../../../common/services';
import type { Package } from '../../../common/types';
import {
  ConfirmDialogComponent,
  FormActionComponent,
  InputFieldIndentComponent,
  InputFieldStringComponent,
} from '../../../common/ui';
import { randomHexColor } from '../../../common/utils';
import { BoxFormFieldComponent, PalletFormFieldComponent } from '../components';
import { MonoPackageService, MultiPackageService } from '../services';
import { packageFormSchema } from './package-form.schema';

@Component({
  selector: 'pal-package-form',
  templateUrl: './package-form.component.html',
  styleUrl: './package-form.component.scss',
  providers: [MultiPackageService, MonoPackageService],
  imports: [
    FormField,
    FormRoot,
    MatDivider,
    PalletFormFieldComponent,
    BoxFormFieldComponent,
    InputFieldIndentComponent,
    InputFieldStringComponent,
    FormActionComponent,
    MatError,
    MatCheckbox,
    FooterSlotDirective,
  ],
})
export class PackageFormComponent {
  private readonly dialog = inject(MatDialog);
  private readonly router = inject(Router);
  private readonly packageStoreService = inject(PackageStoreService);
  private readonly lazyMultiPackageService = injectAsync(() =>
    import('../services').then((s) => s.MultiPackageService),
  );
  private readonly lazyMonoPackageService = injectAsync(() =>
    import('../services').then((s) => s.MonoPackageService),
  );

  protected readonly packageInitialModel = linkedSignal<Package.FormData>(
    this.packageStoreService.packageInitial,
  );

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
          ...BOX_INITIAL_VALUE,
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
    this.packageForm.description().reset(PACKAGE_INITIAL_VALUE.description);
    this.packageForm.name().reset(PACKAGE_INITIAL_VALUE.name);
  }

  protected resetPallet(): void {
    this.packageForm.pallet().reset(PACKAGE_INITIAL_VALUE.pallet);
  }

  protected resetBoxFields(): void {
    const initialValues = this.packageForm
      .boxes()
      .value()
      .map(() => ({
        ...BOX_INITIAL_VALUE,
      }));
    this.packageForm.boxes().reset(initialValues);
  }

  protected resetBoxField(index: number): void {
    const controlField = this.packageForm.boxes[index]();
    controlField.controlValue.update((prev) => ({ ...prev, ...BOX_INITIAL_VALUE }));
    controlField.reset();
  }

  protected resetForm(event: Event): void {
    event.preventDefault();
    this.packageForm().reset(PACKAGE_INITIAL_VALUE);
  }

  private async submitForm(form: FieldTree<Package.FormData>): Promise<void> {
    const formData = form().value();
    this.packageStoreService.setPackageValue(formData);
    const packageService = await (formData.mono
      ? this.lazyMonoPackageService()
      : this.lazyMultiPackageService());
    const packageResult = packageService.calculate(formData);
    this.packageStoreService.setPackageState(packageResult);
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
