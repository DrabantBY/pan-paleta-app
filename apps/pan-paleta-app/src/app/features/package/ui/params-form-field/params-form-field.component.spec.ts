import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { ParamsFormFieldComponent } from './params-form-field.component';

describe('ParamsFormFieldComponent', () => {
  let component: ParamsFormFieldComponent;
  let fixture: ComponentFixture<ParamsFormFieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParamsFormFieldComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ParamsFormFieldComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
