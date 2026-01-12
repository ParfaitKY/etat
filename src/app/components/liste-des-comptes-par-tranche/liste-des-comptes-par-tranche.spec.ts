import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDesComptesParTranche } from './liste-des-comptes-par-tranche';

describe('ListeDesComptesParTranche', () => {
  let component: ListeDesComptesParTranche;
  let fixture: ComponentFixture<ListeDesComptesParTranche>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDesComptesParTranche]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDesComptesParTranche);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
