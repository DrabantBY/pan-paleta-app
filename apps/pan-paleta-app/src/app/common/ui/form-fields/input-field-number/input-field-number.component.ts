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
import { MatError, MatFormField, MatInput, MatLabel, MatSuffix } from '@angular/material/input';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'pal-input-field-number',
  templateUrl: './input-field-number.component.html',
  imports: [MatFormField, MatError, MatLabel, MatInput, MatSuffix, TranslocoPipe],
})
export class InputFieldNumberComponent implements FormValueControl<number | undefined> {
  private readonly matInputRef = viewChild.required(MatInput);

  readonly value = model<number | undefined>();

  readonly name = input<string>('');
  readonly label = input<string>();
  readonly textSuffix = input<string>();

  readonly touched = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly readonly = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly invalid = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly disabled = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly required = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly dirty = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly pending = input<boolean, unknown>(false, { transform: booleanAttribute });

  readonly pattern = input<readonly RegExp[]>([]);
  readonly errors = input<readonly WithOptionalFieldTree<ValidationError>[]>([]);
  readonly disabledReasons = input<readonly WithOptionalFieldTree<DisabledReason>[]>([]);

  readonly touch = output<void>();

  constructor() {
    effect(() => {
      this.matInputRef().errorState = this.invalid() && this.touched();
      this.matInputRef().stateChanges.next();
    });
  }

  protected emitInputEvent(event: InputEvent): void {
    const { value } = event.target as HTMLInputElement;
    this.value.set(Number(value || '0'));
  }

  protected checkInputValue(event: InputEvent): void {
    const { value } = event.target as HTMLInputElement;

    if (
      (value === '0' && event.data === '0') ||
      (value === '0' && event.data === null) ||
      (value.includes('.') && event.data === '.') ||
      /[^\d.]/.test(event.data ?? '')
    )
      event.preventDefault();
  }

  protected emitTouchEvent(): void {
    this.touch.emit();
  }
}
