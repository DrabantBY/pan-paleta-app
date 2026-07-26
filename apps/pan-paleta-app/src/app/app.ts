import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Footer, Header } from './layout';

@Component({
  imports: [RouterModule, Header, Footer],
  selector: 'pal-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'pan-paleta-app';
}
