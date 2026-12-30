import {
  Component,
  computed,
  inject,
  injectAsync,
  linkedSignal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { type FieldTree, FormField, FormRoot, form } from '@angular/forms/signals';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { MatDivider } from '@angular/material/divider';
import { MatAccordion } from '@angular/material/expansion';
import { MatError } from '@angular/material/input';
import { Router } from '@angular/router';
import { BOX_INITIAL_VALUE, PACKAGE_INITIAL_VALUE } from '@app/common/const';
import { FooterSlotDirective, HeaderTitleSlotDirective } from '@app/common/directives';
import { PackageStoreService } from '@app/common/services';
import type { Package } from '@app/common/types';
import {
  ConfirmDialogComponent,
  ExpandPanelComponent,
  FormActionComponent,
  InputFieldIndentComponent,
  InputFieldStringComponent,
} from '@app/common/ui';
import { randomHexColor } from '@app/common/utils';
import { TranslocoPipe } from '@jsverse/transloco';
import { BreakpointService } from '@libs/services';
import { firstValueFrom } from 'rxjs';
import { BoxFormFieldComponent, PalletFormFieldComponent } from '../components';
import { MonoPackageService, MultiPackageService } from '../services';
import { packageFormSchema } from './package-form.schema';

@Component({
  selector: 'pal-package-shell',
  templateUrl: './package-shell.component.html',
  styleUrl: './package-shell.component.scss',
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
    HeaderTitleSlotDirective,
    MatAccordion,
    ExpandPanelComponent,
    TranslocoPipe,
  ],
})
export class PackageShellComponent {
  private readonly dialog = inject(MatDialog);
  private readonly router = inject(Router);
  private readonly packageStoreService = inject(PackageStoreService);
  private readonly palletPanel = viewChild.required<ExpandPanelComponent>('pallet');
  private readonly boxesPanel = viewChild.required<ExpandPanelComponent>('boxes');
  private readonly boxPanelArray = viewChildren<ExpandPanelComponent>('box');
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
      onInvalid: this.openInvalidFields.bind(this),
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

  protected resetTemplate(): void {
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

  protected openBoxesPanel(): void {
    this.boxesPanel().open();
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

  private openInvalidFields(form: FieldTree<Package.FormData>): void {
    if (form.pallet().invalid()) {
      this.palletPanel().open();
    }

    if (form.boxes().invalid()) {
      this.openBoxesPanel();

      for (const box of form.boxes) {
        if (box().invalid()) {
          const key = Number(box().keyInParent());
          this.boxPanelArray().at(key)?.open();
        }
      }
    }
  }

  private async openDialog(): Promise<boolean> {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'attention',
        message: 'confirmDeletion',
      },
    });

    return firstValueFrom(dialogRef.afterClosed());
  }

  // to remove warning NG0956 with one box in array
  private resetBoxValue(): Package.BoxData[] {
    return [{ ...this.packageForm.boxes().value().at(0), ...BOX_INITIAL_VALUE }];
  }
}
