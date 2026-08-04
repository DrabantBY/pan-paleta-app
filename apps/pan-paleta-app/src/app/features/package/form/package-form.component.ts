import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { Component, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { PALLET_SIZE, type PalletType } from '../const';
import type { Package } from '../types';
import { PalletFormFieldComponent, palletFormFieldInitialValue } from '../ui';

@Component({
  selector: 'pal-package-form',
  templateUrl: './package-form.component.html',
  styleUrl: './package-form.component.scss',
  imports: [
    FormField,
    MatButton,
    MatFormField,
    MatLabel,
    MatInput,
    CdkTextareaAutosize,
    PalletFormFieldComponent,
  ],
})
export class PackageFormComponent {
  private readonly packageInitial = signal<Package.FormData>({
    name: '',
    description: '',
    boxes: [],
    pallet: palletFormFieldInitialValue,
  });

  // protected readonly packageForm = form(this.packageInitial, (schema) => {
  //   const isNotOwn = ({ valueOf }: any) => valueOf(pallet.type) !== PALLET_TYPE.OWN;

  //   readonly(schema.pallet.width, { when: isNotOwn });
  //   readonly(schema.pallet.length, { when: isNotOwn });
  //   readonly(schema.pallet.height, { when: isNotOwn });
  // });

  protected readonly packageForm = form(this.packageInitial);
}
