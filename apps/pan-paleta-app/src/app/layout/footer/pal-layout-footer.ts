import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';

@Component({
  selector: 'pal-layout-footer',
  imports: [MatToolbar, MatIcon],
  templateUrl: './pal-layout-footer.html',
  styleUrl: './pal-layout-footer.scss',
})
export class PalLayoutFooter {
  protected readonly year: number = new Date().getFullYear();
}
