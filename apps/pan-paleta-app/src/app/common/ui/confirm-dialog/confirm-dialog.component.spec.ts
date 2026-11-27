import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatDialogHarness, MatTestDialogOpener } from '@angular/material/dialog/testing';
import { firstValueFrom } from 'rxjs';
import { ConfirmDialogComponent } from './confirm-dialog.component';

describe('ConfirmDialogComponent', () => {
  let fixture: ComponentFixture<MatTestDialogOpener<ConfirmDialogComponent, boolean>>;
  let opener: MatTestDialogOpener<ConfirmDialogComponent, boolean>;
  let dialog: MatDialogHarness;

  const TEST_TITLE = 'test title';
  const TEST_MESSAGE = 'test message';
  const TEST_LABEL_OK = 'Ok';
  const TEST_LABEL_NO = 'No';

  beforeEach(async () => {
    const dialogOpener = MatTestDialogOpener.withComponent<ConfirmDialogComponent, boolean>(
      ConfirmDialogComponent,
      {
        data: {
          title: TEST_TITLE,
          message: TEST_MESSAGE,
        },
      },
    );

    await TestBed.configureTestingModule({
      imports: [ConfirmDialogComponent, dialogOpener],
    }).compileComponents();

    fixture = TestBed.createComponent(dialogOpener);
    opener = fixture.componentInstance;
    await fixture.whenStable();
    dialog =
      await TestbedHarnessEnvironment.documentRootLoader(fixture).getHarness(MatDialogHarness);
  });

  it('should create the dialog component', () => {
    expect(opener.dialogRef.componentInstance).toBeTruthy();
    expect(opener.dialogRef.componentInstance).toBeInstanceOf(ConfirmDialogComponent);
  });

  it('should render the title from data', async () => {
    const titleText = await dialog.getTitleText();
    expect(titleText).toBe(TEST_TITLE);
  });

  it('should render the message from data', async () => {
    const contentText = await dialog.getContentText();
    expect(contentText).toBe(TEST_MESSAGE);
  });

  it('should render default buttons', async () => {
    const actionsText = await dialog.getActionsText();
    expect(actionsText).toContain(TEST_LABEL_NO);
    expect(actionsText).toContain(TEST_LABEL_OK);
  });

  it('should cancel the action', async () => {
    const noButton = await dialog.getHarness(MatButtonHarness.with({ text: TEST_LABEL_NO }));
    await noButton.click();
    expect(await firstValueFrom(opener.dialogRef.afterClosed())).toBe(false);
  });

  it('should confirm the action', async () => {
    const okButton = await dialog.getHarness(MatButtonHarness.with({ text: TEST_LABEL_OK }));
    await okButton.click();
    expect(await firstValueFrom(opener.dialogRef.afterClosed())).toBe(true);
  });

  it('should close the dialog by pressing escape', async () => {
    await dialog.close();
    expect(await firstValueFrom(opener.dialogRef.afterClosed())).toBeUndefined();
  });
});
