import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SituationDesPrincipauxIndicateursDeLaCaisse } from './situation-des-principaux-indicateurs-de-la-caisse';

describe('SituationDesPrincipauxIndicateursDeLaCaisse', () => {
  let component: SituationDesPrincipauxIndicateursDeLaCaisse;
  let fixture: ComponentFixture<SituationDesPrincipauxIndicateursDeLaCaisse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SituationDesPrincipauxIndicateursDeLaCaisse]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SituationDesPrincipauxIndicateursDeLaCaisse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
