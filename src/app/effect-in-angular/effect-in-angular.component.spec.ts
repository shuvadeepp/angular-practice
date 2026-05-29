import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EffectInAngularComponent } from './effect-in-angular.component';

describe('EffectInAngularComponent', () => {
  let component: EffectInAngularComponent;
  let fixture: ComponentFixture<EffectInAngularComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EffectInAngularComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EffectInAngularComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
