import { Component } from '@angular/core';
import { PackageFormComponent } from '../form/package-form.component';

@Component({
  selector: 'pal-package-shell',
  templateUrl: './package-shell.component.html',
  styleUrl: './package-shell.component.scss',
  imports: [PackageFormComponent],
})
export class PackageShellComponent {}
