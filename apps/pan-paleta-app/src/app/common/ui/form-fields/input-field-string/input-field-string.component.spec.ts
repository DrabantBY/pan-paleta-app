import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { InputFieldStringComponent } from './input-field-string.component';

describe('InputFieldStringComponent', () => {
  let component: InputFieldStringComponent;
  let fixture: ComponentFixture<InputFieldStringComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputFieldStringComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputFieldStringComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
