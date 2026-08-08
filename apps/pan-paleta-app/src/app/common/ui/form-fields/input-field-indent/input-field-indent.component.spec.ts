import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { InputFieldIndentComponent } from './input-field-indent.component';

describe('InputFieldIndentComponent', () => {
  let component: InputFieldIndentComponent;
  let fixture: ComponentFixture<InputFieldIndentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputFieldIndentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputFieldIndentComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
