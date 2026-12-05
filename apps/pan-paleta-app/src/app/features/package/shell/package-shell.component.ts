import { Component } from '@angular/core';
import { PackageFormComponent } from '../form/package-form.component';

@Component({
  selector: 'pal-package-shell',
  templateUrl: './package-shell.component.html',
  imports: [PackageFormComponent],
})
export class PackageShellComponent {}
