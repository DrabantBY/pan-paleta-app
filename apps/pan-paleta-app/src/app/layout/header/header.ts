import { Component } from '@angular/core';
import { MatToolbar, MatToolbarRow } from '@angular/material/toolbar';

@Component({
  selector: 'pal-header',
  imports: [MatToolbar, MatToolbarRow],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly title: string = 'Pan Paleta';
}
