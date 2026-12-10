import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'pal-logo',
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss',
  imports: [RouterLink, MatIcon],
})
export class LogoComponent {}
