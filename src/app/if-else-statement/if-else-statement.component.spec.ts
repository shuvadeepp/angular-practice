import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IfElseStatementComponent } from './if-else-statement.component';

describe('IfElseStatementComponent', () => {
  let component: IfElseStatementComponent;
  let fixture: ComponentFixture<IfElseStatementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IfElseStatementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IfElseStatementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
