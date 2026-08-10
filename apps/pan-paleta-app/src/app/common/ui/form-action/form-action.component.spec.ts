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

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormActionComponent, MatIconTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(FormActionComponent);
    component = fixture.componentInstance;
    loader = TestbedHarnessEnvironment.loader(fixture);
    fixture.componentRef.setInput('tooltipText', 'Delete btn');
    fixture.componentRef.setInput('icon', 'delete');
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('creates the button component', () => {
    expect(component).toBeTruthy();
  });

  it('shows the tooltip text from input', async () => {
    const tooltip = await loader.getHarness(MatTooltipHarness);
    await tooltip.show();
    expect(await tooltip.getTooltipText()).toBe('Delete btn');
    await tooltip.hide();
  });

  it('renders the icon from input', async () => {
    const icon = await loader.getHarness(MatIconHarness);
    expect(await icon.getName()).toBe('delete');
  });

  it('emits clickEvent output', async () => {
    const emitSpy = vi.fn();
    component.clickEvent.subscribe(emitSpy);
    const button = await loader.getHarness(MatButtonHarness);
    await button.click();
    expect(emitSpy).toHaveBeenCalledOnce();
  });

  it('disables the button', async () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    const button = await loader.getHarness(MatButtonHarness);
    expect(await button.isDisabled()).toBe(true);
  });

  it('does not emit clickEvent output', async () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    const emitSpy = vi.fn();
    component.clickEvent.subscribe(emitSpy);
    const button = await loader.getHarness(MatButtonHarness);
    await button.click();
    expect(emitSpy).not.toHaveBeenCalled();
  });
});
