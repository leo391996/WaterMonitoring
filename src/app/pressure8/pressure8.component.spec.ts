import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pressure8Component } from './pressure8.component';

describe('Pressure8Component', () => {
  let component: Pressure8Component;
  let fixture: ComponentFixture<Pressure8Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Pressure8Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pressure8Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
