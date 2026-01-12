import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtatDeLutilisationDeLaTransformationDeLepargneCollectee } from './etat-de-lutilisation-de-la-transformation-de-lepargne-collectee';

describe('EtatDeLutilisationDeLaTransformationDeLepargneCollectee', () => {
  let component: EtatDeLutilisationDeLaTransformationDeLepargneCollectee;
  let fixture: ComponentFixture<EtatDeLutilisationDeLaTransformationDeLepargneCollectee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtatDeLutilisationDeLaTransformationDeLepargneCollectee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EtatDeLutilisationDeLaTransformationDeLepargneCollectee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
