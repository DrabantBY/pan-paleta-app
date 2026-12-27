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
import { MatError, MatFormField, MatInput, MatLabel, MatPrefix } from '@angular/material/input';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'pal-input-field-color',
  templateUrl: './input-field-color.component.html',
  imports: [MatError, MatInput, MatFormField, MatLabel, MatPrefix, MatIcon, TranslocoPipe],
})
export class InputFieldColorComponent implements FormValueControl<string | undefined> {
  private readonly matInputRef = viewChild.required(MatInput);

  readonly value = model<string | undefined>();

  readonly name = input<string>('');
  readonly label = input<string>('');

  readonly touched = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly readonly = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly invalid = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly disabled = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly required = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly dirty = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly pending = input<boolean, unknown>(false, { transform: booleanAttribute });

  readonly errors = input<readonly WithOptionalFieldTree<ValidationError>[]>([]);
  readonly disabledReasons = input<readonly WithOptionalFieldTree<DisabledReason>[]>([]);

  readonly touch = output<void>();

  constructor() {
    effect(() => {
      this.matInputRef().errorState = this.invalid() && this.touched();
      this.matInputRef().stateChanges.next();
    });
  }

  protected emitInputEvent({ target }: Event): void {
    this.value.set((target as HTMLInputElement).value);
  }

  protected emitTouchEvent(): void {
    this.touch.emit();
  }
}
