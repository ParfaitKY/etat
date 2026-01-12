import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ETATDESRessourcesAffecteesEtDesCreditsConsentisSurRessourcesAffectees } from './etat-des-ressources-affectees-et-des-credits-consentis-sur-ressources-affectees';

describe('ETATDESRessourcesAffecteesEtDesCreditsConsentisSurRessourcesAffectees', () => {
  let component: ETATDESRessourcesAffecteesEtDesCreditsConsentisSurRessourcesAffectees;
  let fixture: ComponentFixture<ETATDESRessourcesAffecteesEtDesCreditsConsentisSurRessourcesAffectees>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ETATDESRessourcesAffecteesEtDesCreditsConsentisSurRessourcesAffectees]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ETATDESRessourcesAffecteesEtDesCreditsConsentisSurRessourcesAffectees);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
