import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pressure5Component } from './pressure5.component';

describe('Pressure5Component', () => {
  let component: Pressure5Component;
  let fixture: ComponentFixture<Pressure5Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Pressure5Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pressure5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
