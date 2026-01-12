import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtatDeLencoursDesCreditsDesDixDebiteursImportants } from './etat-de-lencours-des-credits-des-dix-debiteurs-importants';

describe('EtatDeLencoursDesCreditsDesDixDebiteursImportants', () => {
  let component: EtatDeLencoursDesCreditsDesDixDebiteursImportants;
  let fixture: ComponentFixture<EtatDeLencoursDesCreditsDesDixDebiteursImportants>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtatDeLencoursDesCreditsDesDixDebiteursImportants]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EtatDeLencoursDesCreditsDesDixDebiteursImportants);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
