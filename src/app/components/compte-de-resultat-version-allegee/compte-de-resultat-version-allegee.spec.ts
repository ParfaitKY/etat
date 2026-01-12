import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompteDeResultatVersionAllegee } from './compte-de-resultat-version-allegee';

describe('CompteDeResultatVersionAllegee', () => {
  let component: CompteDeResultatVersionAllegee;
  let fixture: ComponentFixture<CompteDeResultatVersionAllegee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompteDeResultatVersionAllegee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompteDeResultatVersionAllegee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
