import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarCiudades } from './listar-ciudades';

describe('ListarCiudades', () => {
  let component: ListarCiudades;
  let fixture: ComponentFixture<ListarCiudades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarCiudades]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListarCiudades);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
