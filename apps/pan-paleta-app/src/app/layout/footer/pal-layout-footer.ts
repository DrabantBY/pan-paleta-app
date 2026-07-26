import { Component } from '@angular/core';
import { MatToolbar, MatToolbarRow } from '@angular/material/toolbar';

@Component({
  selector: 'pal-layout-footer',
  imports: [MatToolbar, MatToolbarRow],
  templateUrl: './pal-layout-footer.html',
  styleUrl: './pal-layout-footer.scss',
})
export class PalLayoutFooter {
  protected readonly year: number = new Date().getFullYear();
}
