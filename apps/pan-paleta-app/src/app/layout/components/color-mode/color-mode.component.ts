import { Component, input, output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatMenuItem } from '@angular/material/menu';
import { COLOR_MODE, type ColorModeType } from '../../../common/const';

@Component({
  selector: 'pal-color-mode',
  templateUrl: './color-mode.component.html',
  styleUrl: './color-mode.component.scss',
  imports: [MatIcon, MatMenuItem],
})
export class ColorModeComponent {
  readonly mode = input.required<ColorModeType>();
  readonly modeEvent = output<ColorModeType>();

  protected emitModeEvent(): void {
    this.modeEvent.emit(this.mode() === COLOR_MODE.LIGHT ? COLOR_MODE.DARK : COLOR_MODE.LIGHT);
  }
}
