import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { HeaderTitleSlotDirective } from '@app/common/directives';

@Component({
  selector: 'pal-not-found',
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
  imports: [HeaderTitleSlotDirective, NgOptimizedImage],
})
export class NotFoundComponent {}
