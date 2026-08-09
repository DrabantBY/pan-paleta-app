import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { ResetBtnComponent } from './reset-btn.component';

describe('ResetBtnComponent', () => {
  let component: ResetBtnComponent;
  let fixture: ComponentFixture<ResetBtnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResetBtnComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ResetBtnComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
