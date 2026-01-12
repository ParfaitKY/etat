import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FicheDeSuivieDeLaTresorerie } from './fiche-de-suivie-de-la-tresorerie';

describe('FicheDeSuivieDeLaTresorerie', () => {
  let component: FicheDeSuivieDeLaTresorerie;
  let fixture: ComponentFixture<FicheDeSuivieDeLaTresorerie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FicheDeSuivieDeLaTresorerie]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FicheDeSuivieDeLaTresorerie);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
