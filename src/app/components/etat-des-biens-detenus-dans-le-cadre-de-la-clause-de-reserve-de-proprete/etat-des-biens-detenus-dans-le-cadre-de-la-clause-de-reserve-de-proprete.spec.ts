import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ETATDESBIENSDETENUSDANSLECADREDELACLAUSEDERESERVEDEPROPRETE } from './etat-des-biens-detenus-dans-le-cadre-de-la-clause-de-reserve-de-proprete';

describe('ETATDESBIENSDETENUSDANSLECADREDELACLAUSEDERESERVEDEPROPRETE', () => {
  let component: ETATDESBIENSDETENUSDANSLECADREDELACLAUSEDERESERVEDEPROPRETE;
  let fixture: ComponentFixture<ETATDESBIENSDETENUSDANSLECADREDELACLAUSEDERESERVEDEPROPRETE>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ETATDESBIENSDETENUSDANSLECADREDELACLAUSEDERESERVEDEPROPRETE]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ETATDESBIENSDETENUSDANSLECADREDELACLAUSEDERESERVEDEPROPRETE);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
