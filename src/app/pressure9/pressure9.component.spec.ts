import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pressure9Component } from './pressure9.component';

describe('Pressure9Component', () => {
  let component: Pressure9Component;
  let fixture: ComponentFixture<Pressure9Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Pressure9Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pressure9Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
