import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { PalletFormFieldComponent } from './pallet-form-field.component';

describe('PalletFormFieldComponent', () => {
  let component: PalletFormFieldComponent;
  let fixture: ComponentFixture<PalletFormFieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PalletFormFieldComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PalletFormFieldComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
