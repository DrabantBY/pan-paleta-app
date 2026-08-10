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

  const TEST_TEXT = 'Delete btn';
  const TEST_ICON = 'delete';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormActionComponent, MatIconTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(FormActionComponent);
    component = fixture.componentInstance;
    loader = TestbedHarnessEnvironment.loader(fixture);
    fixture.componentRef.setInput('tooltipText', TEST_TEXT);
    fixture.componentRef.setInput('icon', TEST_ICON);
    fixture.detectChanges();
  });

  it('should create the button component', () => {
    expect(component).toBeTruthy();
  });

  it('should show the tooltip text from input', async () => {
    const tooltip = await loader.getHarness(MatTooltipHarness);
    await tooltip.show();
    expect(await tooltip.getTooltipText()).toBe(TEST_TEXT);
    await tooltip.hide();
  });

  it('should render the icon from input', async () => {
    const icon = await loader.getHarness(MatIconHarness);
    expect(await icon.getName()).toBe(TEST_ICON);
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
    fixture.detectChanges();
    const button = await loader.getHarness(MatButtonHarness);
    expect(await button.isDisabled()).toBe(true);
  });

  it('should not emit clickEvent output', async () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    const emitSpy = vi.fn();
    component.clickEvent.subscribe(emitSpy);
    const button = await loader.getHarness(MatButtonHarness);
    await button.click();
    expect(emitSpy).not.toHaveBeenCalled();
  });
});
