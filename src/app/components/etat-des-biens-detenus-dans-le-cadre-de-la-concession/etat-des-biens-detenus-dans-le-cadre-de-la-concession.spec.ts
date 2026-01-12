import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ETATDESBIENSDETENUSDANSLECADREDELACONCESSION } from './etat-des-biens-detenus-dans-le-cadre-de-la-concession';

describe('ETATDESBIENSDETENUSDANSLECADREDELACONCESSION', () => {
  let component: ETATDESBIENSDETENUSDANSLECADREDELACONCESSION;
  let fixture: ComponentFixture<ETATDESBIENSDETENUSDANSLECADREDELACONCESSION>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ETATDESBIENSDETENUSDANSLECADREDELACONCESSION]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ETATDESBIENSDETENUSDANSLECADREDELACONCESSION);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
