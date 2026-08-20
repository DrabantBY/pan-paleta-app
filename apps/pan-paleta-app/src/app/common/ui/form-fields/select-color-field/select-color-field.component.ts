import {
  booleanAttribute,
  Component,
  effect,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import type {
  DisabledReason,
  FormValueControl,
  ValidationError,
  WithOptionalFieldTree,
} from '@angular/forms/signals';
import { MatIcon } from '@angular/material/icon';
import { MatError, MatFormField, MatLabel, MatPrefix } from '@angular/material/input';
import { MatOption, MatSelect, type MatSelectChange } from '@angular/material/select';

@Component({
  selector: 'pal-select-color-field',
  templateUrl: './select-color-field.component.html',
  styleUrl: './select-color-field.component.scss',
  imports: [MatError, MatSelect, MatOption, MatFormField, MatLabel, MatPrefix, MatIcon],
})
export class SelectColorFieldComponent implements FormValueControl<string | undefined> {
  private readonly matSelectRef = viewChild.required(MatSelect);

  protected readonly COLORS = [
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

  readonly value = model<string | undefined>();

  readonly name = input<string>('');
  readonly touched = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly readonly = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly invalid = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly disabled = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly required = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly dirty = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly pending = input<boolean, unknown>(false, { transform: booleanAttribute });

  readonly disabledReasons = input<readonly WithOptionalFieldTree<DisabledReason>[]>([]);
  readonly errors = input<readonly WithOptionalFieldTree<ValidationError>[]>([]);

  readonly touch = output<void>();

  constructor() {
    effect(() => {
      this.matSelectRef().errorState = this.invalid() && this.touched();
      this.matSelectRef().stateChanges.next();
    });
  }

  protected emitSelectChange({ value }: MatSelectChange<string>): void {
    this.value.set(value);
  }

  protected emitTouchEvent(): void {
    this.touch.emit();
  }
}
