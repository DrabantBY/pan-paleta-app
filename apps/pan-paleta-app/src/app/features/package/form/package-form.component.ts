import { Component, computed, inject, injectAsync, linkedSignal } from '@angular/core';
import { type FieldTree, FormField, FormRoot, form } from '@angular/forms/signals';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { MatDivider } from '@angular/material/divider';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelDescription,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
} from '@angular/material/expansion';
import { MatIcon } from '@angular/material/icon';
import { MatError } from '@angular/material/input';
import { Router } from '@angular/router';
import { BreakpointService } from '@libs/services';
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
    MatAccordion,
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatExpansionPanelDescription,
    MatIcon,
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

  protected readonly isMobile = inject(BreakpointService).isMobile;

  protected readonly packageInitialModel = linkedSignal<Package.FormData>(
    this.packageStoreService.packageInitial,
  );

  protected readonly packageForm = form(this.packageInitialModel, packageFormSchema, {
    submission: {
      action: this.submitForm.bind(this),
    },
  });

  protected readonly disableReset = computed<boolean>(() => !this.packageForm().dirty());
  protected readonly disableResetBoxFields = computed<boolean>(
    () => !this.packageForm.boxes().dirty(),
  );

  protected insertBoxField(): void {
    this.packageForm.boxes().value.update((prev) => [
      ...prev,
      {
        ...BOX_INITIAL_VALUE,
        color: randomHexColor(),
      },
    ]);

    this.packageForm.boxes().markAsDirty();
  }

  protected async deleteBoxField(box: FieldTree<Package.BoxData, number>): Promise<void> {
    const hasConfirm = await this.openDialog();
    if (!hasConfirm) return;
    this.packageForm.boxes().value.update((prev) => prev.filter((item) => item !== box().value()));
    this.packageForm.boxes().markAsDirty();
  }

  protected resetLayout(): void {
    this.packageForm.description().reset(PACKAGE_INITIAL_VALUE.description);
    this.packageForm.name().reset(PACKAGE_INITIAL_VALUE.name);
  }

  protected resetPallet(): void {
    this.packageForm.pallet().reset(PACKAGE_INITIAL_VALUE.pallet);
  }

  protected resetBoxFields(): void {
    this.packageForm.boxes().reset(this.resetBoxValue());
  }

  protected resetBoxField(box: FieldTree<Package.BoxData, number>): void {
    box().reset({ ...box().value(), ...BOX_INITIAL_VALUE });
  }

  protected resetForm(event: Event): void {
    event.preventDefault();
    this.packageForm().reset({ ...PACKAGE_INITIAL_VALUE, boxes: this.resetBoxValue() });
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

  // to remove warning NG0956 with one box in array
  private resetBoxValue(): Package.BoxData[] {
    return [{ ...this.packageForm.boxes().value().at(0), ...BOX_INITIAL_VALUE }];
  }
}
