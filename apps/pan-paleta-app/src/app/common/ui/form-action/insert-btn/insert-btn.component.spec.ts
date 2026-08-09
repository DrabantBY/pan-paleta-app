import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { InsertBtnComponent } from './insert-btn.component';

describe('InsertBtnComponent', () => {
  let component: InsertBtnComponent;
  let fixture: ComponentFixture<InsertBtnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsertBtnComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InsertBtnComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
