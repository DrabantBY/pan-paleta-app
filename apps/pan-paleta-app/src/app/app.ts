import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PalLayoutShell } from './layout';

@Component({
  imports: [RouterModule, PalLayoutShell],
  selector: 'pal-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
