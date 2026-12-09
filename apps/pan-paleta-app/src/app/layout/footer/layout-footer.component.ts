import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';

@Component({
  selector: 'pal-layout-footer',
  imports: [MatToolbar, MatIcon],
  templateUrl: './layout-footer.component.html',
})
export class LayoutFooterComponent {
  protected readonly year: number = new Date().getFullYear();
}
