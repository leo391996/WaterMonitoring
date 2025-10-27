import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pressure3Component } from './pressure3.component';

describe('Pressure3Component', () => {
  let component: Pressure3Component;
  let fixture: ComponentFixture<Pressure3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Pressure3Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pressure3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
