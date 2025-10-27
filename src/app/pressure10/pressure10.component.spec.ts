import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pressure10Component } from './pressure10.component';

describe('Pressure10Component', () => {
  let component: Pressure10Component;
  let fixture: ComponentFixture<Pressure10Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Pressure10Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pressure10Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
