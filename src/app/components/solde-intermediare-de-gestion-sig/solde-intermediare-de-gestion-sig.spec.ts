import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoldeIntermediareDeGestionSig } from './solde-intermediare-de-gestion-sig';

describe('SoldeIntermediareDeGestionSig', () => {
  let component: SoldeIntermediareDeGestionSig;
  let fixture: ComponentFixture<SoldeIntermediareDeGestionSig>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoldeIntermediareDeGestionSig]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoldeIntermediareDeGestionSig);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
