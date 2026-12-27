import { booleanAttribute, Component, input, output } from '@angular/core';
import { MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatTooltip } from '@angular/material/tooltip';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'pal-form-action',
  templateUrl: './form-action.component.html',
  styleUrl: './form-action.component.scss',
  imports: [MatIcon, MatMiniFabButton, MatTooltip, TranslocoPipe],
})
export class FormActionComponent {
  readonly icon = input.required<string>();
  readonly tooltipText = input.required<string>();
  readonly type = input<'submit' | 'reset' | 'button'>('button');
  readonly formId = input<string>();
  readonly disabled = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly clickEvent = output<void>();

  protected emitClickEvent(): void {
    this.clickEvent.emit();
  }
}
