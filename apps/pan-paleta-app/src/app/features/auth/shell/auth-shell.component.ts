import { Component, computed, inject, signal } from '@angular/core';
import { type FieldTree, FormField, FormRoot, form } from '@angular/forms/signals';
import { MatDivider } from '@angular/material/divider';
import { MatRadioButton, type MatRadioChange, MatRadioGroup } from '@angular/material/radio';
import { HeaderTitleSlotDirective } from '@app/common/directives';
import type { User } from '@app/common/types';
import { FormActionComponent, InputFieldStringComponent } from '@app/common/ui';
import { TranslocoPipe } from '@jsverse/transloco';
import { AUTH_INITIAL_VALUE } from '../const';
import { authFormSchema } from './auth-form.schema';

@Component({
  selector: 'pal-auth-shell',
  templateUrl: './auth-shell.component.html',
  styleUrl: './auth-shell.component.scss',
  imports: [
    MatRadioGroup,
    MatRadioButton,
    MatDivider,
    HeaderTitleSlotDirective,
    InputFieldStringComponent,
    FormField,
    FormRoot,
    FormActionComponent,
    TranslocoPipe,
  ],
})
export class AuthShellComponent {
  private readonly authInitialModel = signal<User.AuthDto>(AUTH_INITIAL_VALUE);

  protected readonly currentAuthAction = signal<'signup' | 'signin'>('signin');

  protected readonly authForm = form(this.authInitialModel, authFormSchema, {
    submission: {
      action: this.submitForm.bind(this),
    },
  });

  protected readonly disableReset = computed<boolean>(() => !this.authForm().dirty());

  private async submitForm(form: FieldTree<User.AuthDto>): Promise<void> {}

  protected resetForm(): void {
    this.authForm().reset(AUTH_INITIAL_VALUE);
  }

  protected changeAuthAction({ value }: MatRadioChange<'signup' | 'signin'>): void {
    this.currentAuthAction.set(value);
  }
}
