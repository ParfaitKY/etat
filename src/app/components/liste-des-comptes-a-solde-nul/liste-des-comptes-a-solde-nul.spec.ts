import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDesComptesASoldeNul } from './liste-des-comptes-a-solde-nul';

describe('ListeDesComptesASoldeNul', () => {
  let component: ListeDesComptesASoldeNul;
  let fixture: ComponentFixture<ListeDesComptesASoldeNul>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDesComptesASoldeNul]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDesComptesASoldeNul);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
