import type { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatIconHarness, MatIconTestingModule } from '@angular/material/icon/testing';
import { MatTooltipHarness } from '@angular/material/tooltip/testing';
import { FormActionComponent } from './form-action.component';

describe('FormActionComponent', () => {
  let component: FormActionComponent;
  let fixture: ComponentFixture<FormActionComponent>;
  let loader: HarnessLoader;

  const TEST_TOOLTIP_TEXT = 'Delete btn';
  const TEST_BUTTON_ICON = 'delete';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormActionComponent, MatIconTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(FormActionComponent);
    component = fixture.componentInstance;
    loader = TestbedHarnessEnvironment.loader(fixture);
    fixture.componentRef.setInput('tooltipText', TEST_TOOLTIP_TEXT);
    fixture.componentRef.setInput('icon', TEST_BUTTON_ICON);
    await fixture.whenStable();
  });

  it('should create the button component', () => {
    expect(component).toBeTruthy();
    expect(component).toBeInstanceOf(FormActionComponent);
  });

  it('should have button type and icon variant', async () => {
    const button = await loader.getHarness(MatButtonHarness);
    expect(await button.getType()).toBe('button');
    expect(await button.getVariant()).toBe('icon');
  });

  it('should show and hide the tooltip', async () => {
    const tooltip = await loader.getHarness(MatTooltipHarness);
    await tooltip.show();
    expect(await tooltip.isOpen()).toBe(true);
    expect(await tooltip.getTooltipText()).toBe(TEST_TOOLTIP_TEXT);
    await tooltip.hide();
    expect(await tooltip.isOpen()).toBe(false);
  });

  it('should render the icon from input', async () => {
    const icon = await loader.getHarness(MatIconHarness);
    expect(await icon.getName()).toBe(TEST_BUTTON_ICON);
  });

  it('should emit clickEvent output', async () => {
    const emitSpy = vi.fn();
    component.clickEvent.subscribe(emitSpy);
    const button = await loader.getHarness(MatButtonHarness);
    await button.click();
    expect(emitSpy).toHaveBeenCalledOnce();
  });

  it('should disable the button', async () => {
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    const button = await loader.getHarness(MatButtonHarness);
    expect(await button.isDisabled()).toBe(true);
  });

  it('should not emit clickEvent output', async () => {
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    const emitSpy = vi.fn();
    component.clickEvent.subscribe(emitSpy);
    const button = await loader.getHarness(MatButtonHarness);
    await button.click();
    expect(emitSpy).not.toHaveBeenCalled();
  });
});
