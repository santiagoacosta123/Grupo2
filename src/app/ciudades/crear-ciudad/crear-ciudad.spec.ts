import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearCiudad } from './crear-ciudad';

describe('CrearCiudad', () => {
  let component: CrearCiudad;
  let fixture: ComponentFixture<CrearCiudad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearCiudad]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrearCiudad);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
