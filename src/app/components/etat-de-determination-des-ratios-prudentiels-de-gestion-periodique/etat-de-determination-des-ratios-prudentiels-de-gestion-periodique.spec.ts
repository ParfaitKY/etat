import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtatDeDeterminationDesRatiosPrudentielsDeGestionPeriodique } from './etat-de-determination-des-ratios-prudentiels-de-gestion-periodique';

describe('EtatDeDeterminationDesRatiosPrudentielsDeGestionPeriodique', () => {
  let component: EtatDeDeterminationDesRatiosPrudentielsDeGestionPeriodique;
  let fixture: ComponentFixture<EtatDeDeterminationDesRatiosPrudentielsDeGestionPeriodique>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtatDeDeterminationDesRatiosPrudentielsDeGestionPeriodique]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EtatDeDeterminationDesRatiosPrudentielsDeGestionPeriodique);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
