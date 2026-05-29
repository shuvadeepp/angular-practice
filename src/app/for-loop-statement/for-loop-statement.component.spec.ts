import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForLoopStatementComponent } from './for-loop-statement.component';

describe('ForLoopStatementComponent', () => {
  let component: ForLoopStatementComponent;
  let fixture: ComponentFixture<ForLoopStatementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForLoopStatementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForLoopStatementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
