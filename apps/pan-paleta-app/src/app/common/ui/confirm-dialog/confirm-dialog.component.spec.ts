import type { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ConfirmDialogComponent } from './confirm-dialog.component';

describe('ConfirmDialogComponent', () => {
  let component: ConfirmDialogComponent;
  let fixture: ComponentFixture<ConfirmDialogComponent>;
  let loader: HarnessLoader;
  const dialogRefMock = { close: vi.fn() };

  const TEST_TITLE = 'test title';
  const TEST_MESSAGE = 'test message';
  const TEST_LABEL_OK = 'Ok';
  const TEST_LABEL_NO = 'No';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmDialogComponent],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            title: TEST_TITLE,
            message: TEST_MESSAGE,
          },
        },
        { provide: MatDialogRef, useValue: dialogRefMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmDialogComponent);
    component = fixture.componentInstance;
    loader = TestbedHarnessEnvironment.loader(fixture);
    fixture.detectChanges();
  });

  it('should create the dialog component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the title from data', () => {
    const element = fixture.nativeElement.querySelector('[mat-dialog-title]');
    expect(element?.textContent).toContain(TEST_TITLE);
  });

  it('should render the message from data', () => {
    const element = fixture.nativeElement.querySelector('mat-dialog-content');
    expect(element?.textContent).toContain(TEST_MESSAGE);
  });

  it('should render default buttons', async () => {
    const buttons = await loader.getAllHarnesses(MatButtonHarness);
    expect(buttons).toHaveLength(2);
    expect(await buttons[0].getText()).toBe(TEST_LABEL_NO);
    expect(await buttons[1].getText()).toBe(TEST_LABEL_OK);
  });

  it('should cancel the action', async () => {
    const noButton = await loader.getHarness(MatButtonHarness.with({ text: TEST_LABEL_NO }));
    await noButton.click();
    expect(dialogRefMock.close).toHaveBeenCalledWith(false);
  });

  it('should confirm the action', async () => {
    const okButton = await loader.getHarness(MatButtonHarness.with({ text: TEST_LABEL_OK }));
    await okButton.click();
    expect(dialogRefMock.close).toHaveBeenCalledWith(true);
  });
});
