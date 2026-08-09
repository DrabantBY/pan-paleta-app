import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectColorFieldComponent } from './select-color-field.component';

describe('SelectColorFieldComponent', () => {
  let component: SelectColorFieldComponent;
  let fixture: ComponentFixture<SelectColorFieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectColorFieldComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectColorFieldComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
