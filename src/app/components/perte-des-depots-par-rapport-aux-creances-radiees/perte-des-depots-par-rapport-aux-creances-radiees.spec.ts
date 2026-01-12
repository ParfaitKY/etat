import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerteDesDepotsParRapportAuxCreancesRadiees } from './perte-des-depots-par-rapport-aux-creances-radiees';

describe('PerteDesDepotsParRapportAuxCreancesRadiees', () => {
  let component: PerteDesDepotsParRapportAuxCreancesRadiees;
  let fixture: ComponentFixture<PerteDesDepotsParRapportAuxCreancesRadiees>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerteDesDepotsParRapportAuxCreancesRadiees]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerteDesDepotsParRapportAuxCreancesRadiees);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
