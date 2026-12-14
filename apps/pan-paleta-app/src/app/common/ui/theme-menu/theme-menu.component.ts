import { Component, DOCUMENT, inject } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuContent, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';

@Component({
  selector: 'pal-theme-menu',
  templateUrl: './theme-menu.component.html',
  styleUrl: './theme-menu.component.scss',
  imports: [MatIcon, MatMenu, MatIconButton, MatMenuItem, MatMenuTrigger, MatMenuContent],
})
export class ThemeMenuComponent {
  private readonly doc = inject(DOCUMENT);

  protected readonly themes = [
    {
      name: 'rose',
      label: 'Rose',
      icon: 'brush',
      color: 'var(--rose-primary)',
    },
    {
      name: 'cyan',
      label: 'Cyan',
      icon: 'brush',
      color: 'var(--cyan-primary)',
    },

    {
      name: 'azure',
      label: 'Azure',
      icon: 'brush',
      color: 'var(--azure-primary)',
    },
    {
      name: 'magenta',
      label: 'Magenta',
      icon: 'brush',
      color: 'var(--magenta-primary)',
    },
  ];
  protected changeTheme(name: string): void {
    this.doc.body.dataset['theme'] = name;
  }
}
