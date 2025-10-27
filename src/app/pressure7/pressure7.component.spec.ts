import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pressure7Component } from './pressure7.component';

describe('Pressure7Component', () => {
  let component: Pressure7Component;
  let fixture: ComponentFixture<Pressure7Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Pressure7Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pressure7Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
