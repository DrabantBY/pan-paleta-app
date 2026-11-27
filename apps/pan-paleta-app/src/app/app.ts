import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LayoutShellComponent } from './layout';

@Component({
  imports: [RouterModule, LayoutShellComponent],
  selector: 'pal-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
