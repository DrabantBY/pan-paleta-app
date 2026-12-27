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
import { MatError, MatFormField, MatInput, MatLabel } from '@angular/material/input';
import {
  INPUT_FIELD_MODE,
  INPUT_FIELD_TYPE,
  type InputFieldMode,
  type InputFieldType,
} from '@app/common/const';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'pal-input-field-string',
  templateUrl: './input-field-string.component.html',
  imports: [MatFormField, MatError, MatLabel, MatInput, TranslocoPipe],
})
export class InputFieldStringComponent implements FormValueControl<string | undefined> {
  private readonly matInputRef = viewChild.required(MatInput);

  readonly type = input<InputFieldType>(INPUT_FIELD_TYPE.TEXT);
  readonly mode = input<InputFieldMode>(INPUT_FIELD_MODE.TEXT);
  readonly name = input<string>('');
  readonly label = input<string>();

  readonly value = model<string | undefined>();

  readonly touched = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly readonly = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly invalid = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly disabled = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly required = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly dirty = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly pending = input<boolean, unknown>(false, { transform: booleanAttribute });

  readonly pattern = input<readonly RegExp[]>([]);
  readonly disabledReasons = input<readonly WithOptionalFieldTree<DisabledReason>[]>([]);
  readonly errors = input<readonly WithOptionalFieldTree<ValidationError>[]>([]);

  readonly touch = output<void>();

  constructor() {
    effect(() => {
      this.matInputRef().errorState = this.invalid() && this.touched();
      this.matInputRef().stateChanges.next();
    });
  }

  protected emitInputEvent(event: Event): void {
    this.value.set((event.target as HTMLInputElement).value);
  }

  protected emitTouchEvent(): void {
    this.touch.emit();
  }
}
