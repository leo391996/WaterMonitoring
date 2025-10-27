import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pressure4Component } from './pressure4.component';

describe('Pressure4Component', () => {
  let component: Pressure4Component;
  let fixture: ComponentFixture<Pressure4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Pressure4Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pressure4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
