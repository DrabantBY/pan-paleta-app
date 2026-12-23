import { NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { FOOTER_SLOT } from '../../common/directives';

@Component({
  selector: 'pal-layout-footer',
  templateUrl: './layout-footer.component.html',
  imports: [MatToolbar, MatIcon, NgTemplateOutlet],
})
export class LayoutFooterComponent {
  protected readonly slot = inject(FOOTER_SLOT).asReadonly();
  protected readonly year: number = new Date().getFullYear();
}
