import { booleanAttribute, Component, input, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatTooltip } from '@angular/material/tooltip';

@Component({
  selector: 'pal-insert-btn',
  templateUrl: './insert-btn.component.html',
  styleUrl: './insert-btn.component.scss',
  imports: [MatIcon, MatIconButton, MatTooltip],
})
export class InsertBtnComponent {
  readonly tooltipText = input.required<string>();
  readonly disabled = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly clickEvent = output<void>();

  protected onClick(): void {
    this.clickEvent.emit();
  }
}
