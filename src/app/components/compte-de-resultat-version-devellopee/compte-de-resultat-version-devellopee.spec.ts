import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompteDeResultatVersionDevellopee } from './compte-de-resultat-version-devellopee';

describe('CompteDeResultatVersionDevellopee', () => {
  let component: CompteDeResultatVersionDevellopee;
  let fixture: ComponentFixture<CompteDeResultatVersionDevellopee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompteDeResultatVersionDevellopee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompteDeResultatVersionDevellopee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
