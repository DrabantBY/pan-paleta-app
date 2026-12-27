import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  Component,
  contentChild,
  input,
  TemplateRef,
  viewChild,
} from '@angular/core';
import {
  MatExpansionPanel,
  MatExpansionPanelContent,
  MatExpansionPanelDescription,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
} from '@angular/material/expansion';
import { MatIcon } from '@angular/material/icon';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'pal-expand-panel',
  templateUrl: './expand-panel.component.html',
  styleUrl: './expand-panel.component.scss',
  imports: [
    MatExpansionPanel,
    MatExpansionPanelContent,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatExpansionPanelDescription,
    NgTemplateOutlet,
    MatIcon,
    TranslocoPipe,
  ],
})
export class ExpandPanelComponent {
  protected readonly actionSlot = contentChild('actionSlot', { read: TemplateRef });
  protected readonly masterSlot = contentChild('masterSlot', { read: TemplateRef });
  protected readonly panel = viewChild.required<MatExpansionPanel>(MatExpansionPanel);

  readonly title = input<string>();
  readonly description = input<string>();
  readonly icon = input<string>();
  readonly color = input<string>();
  readonly expanded = input<boolean, unknown>(false, { transform: booleanAttribute });

  close(): void {
    this.panel().close();
  }

  open(): void {
    this.panel().open();
  }

  toggle(): void {
    this.panel().toggle();
  }
}
