import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDesComptesDansUneFourchette } from './liste-des-comptes-dans-une-fourchette';

describe('ListeDesComptesDansUneFourchette', () => {
  let component: ListeDesComptesDansUneFourchette;
  let fixture: ComponentFixture<ListeDesComptesDansUneFourchette>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDesComptesDansUneFourchette]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDesComptesDansUneFourchette);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
