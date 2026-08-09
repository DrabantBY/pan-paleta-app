import { booleanAttribute, Component, input, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatTooltip } from '@angular/material/tooltip';

@Component({
  selector: 'pal-delete-btn',
  templateUrl: './delete-btn.component.html',
  styleUrl: './delete-btn.component.scss',
  imports: [MatIcon, MatIconButton, MatTooltip],
})
export class DeleteBtnComponent {
  readonly tooltipText = input.required<string>();
  readonly disabled = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly clickEvent = output<void>();

  protected onClick(): void {
    this.clickEvent.emit();
  }
}
