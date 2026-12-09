import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'pal-logo',
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss',
  imports: [NgOptimizedImage, RouterLink],
})
export class LogoComponent {}
