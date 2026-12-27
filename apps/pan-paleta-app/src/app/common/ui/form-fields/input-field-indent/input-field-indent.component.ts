import { CdkTextareaAutosize } from '@angular/cdk/text-field';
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
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'pal-input-field-indent',
  templateUrl: './input-field-indent.component.html',
  imports: [MatFormField, MatError, MatLabel, MatInput, CdkTextareaAutosize, TranslocoPipe],
})
export class InputFieldIndentComponent implements FormValueControl<string | undefined> {
  private readonly matInputRef = viewChild.required(MatInput);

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
