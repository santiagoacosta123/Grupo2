import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActualizarPais } from './actualizar-pais';

describe('ActualizarPais', () => {
  let component: ActualizarPais;
  let fixture: ComponentFixture<ActualizarPais>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActualizarPais]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActualizarPais);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
