import { Component } from '@angular/core';
import { MatToolbar, MatToolbarRow } from '@angular/material/toolbar';

@Component({
  selector: 'pal-layout-header',
  imports: [MatToolbar, MatToolbarRow],
  templateUrl: './pal-layout-header.html',
  styleUrl: './pal-layout-header.scss',
})
export class PalLayoutHeader {
  protected readonly title: string = 'Pan Paleta';
}
