import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pressure6Component } from './pressure6.component';

describe('Pressure6Component', () => {
  let component: Pressure6Component;
  let fixture: ComponentFixture<Pressure6Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Pressure6Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pressure6Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
