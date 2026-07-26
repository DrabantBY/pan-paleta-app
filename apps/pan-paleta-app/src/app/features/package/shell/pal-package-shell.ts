import { Component } from '@angular/core';
import { PalPackageForm } from '../form/pal-package-form';

@Component({
  selector: 'pal-package-shell',
  imports: [PalPackageForm],
  templateUrl: './pal-package-shell.html',
  styleUrl: './pal-package-shell.scss',
})
export class PalPackageShell {}
