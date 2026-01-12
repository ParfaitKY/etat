import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ETATDETRAITEMENTETDELAREEVALUATION } from './etat-de-traitement-et-de-la-reevaluation';

describe('ETATDETRAITEMENTETDELAREEVALUATION', () => {
  let component: ETATDETRAITEMENTETDELAREEVALUATION;
  let fixture: ComponentFixture<ETATDETRAITEMENTETDELAREEVALUATION>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ETATDETRAITEMENTETDELAREEVALUATION]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ETATDETRAITEMENTETDELAREEVALUATION);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
