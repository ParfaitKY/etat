import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ETATDeDeterminationDesRatiosPrudentielsDeGestionAnnuel } from './etat-de-determination-des-ratios-prudentiels-de-gestion-annuel';

describe('ETATDeDeterminationDesRatiosPrudentielsDeGestionAnnuel', () => {
  let component: ETATDeDeterminationDesRatiosPrudentielsDeGestionAnnuel;
  let fixture: ComponentFixture<ETATDeDeterminationDesRatiosPrudentielsDeGestionAnnuel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ETATDeDeterminationDesRatiosPrudentielsDeGestionAnnuel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ETATDeDeterminationDesRatiosPrudentielsDeGestionAnnuel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
