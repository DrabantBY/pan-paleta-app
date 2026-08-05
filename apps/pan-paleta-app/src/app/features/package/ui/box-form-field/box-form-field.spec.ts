import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { BoxFormFieldComponent } from './box-form-field.component';

describe('BoxFormFieldComponent', () => {
  let component: BoxFormFieldComponent;
  let fixture: ComponentFixture<BoxFormFieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoxFormFieldComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BoxFormFieldComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
