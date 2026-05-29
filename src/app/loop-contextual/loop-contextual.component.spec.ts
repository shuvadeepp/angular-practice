import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoopContextualComponent } from './loop-contextual.component';

describe('LoopContextualComponent', () => {
  let component: LoopContextualComponent;
  let fixture: ComponentFixture<LoopContextualComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoopContextualComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoopContextualComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
