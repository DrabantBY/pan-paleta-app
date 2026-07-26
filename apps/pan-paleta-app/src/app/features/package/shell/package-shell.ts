import { Component } from '@angular/core';
import {
  MatDrawer,
  MatDrawerContainer,
  MatDrawerContent,
} from '@angular/material/sidenav';
import { PackageForm } from '../form/package-form';

@Component({
  selector: 'pal-package-shell',
  imports: [MatDrawer, MatDrawerContainer, MatDrawerContent, PackageForm],
  templateUrl: './package-shell.html',
  styleUrl: './package-shell.css',
})
export class PackageShell {}
