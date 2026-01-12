import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ETATDAFFECTATTIONDURESULTAT } from './etat-daffectattion-du-resultat';

describe('ETATDAFFECTATTIONDURESULTAT', () => {
  let component: ETATDAFFECTATTIONDURESULTAT;
  let fixture: ComponentFixture<ETATDAFFECTATTIONDURESULTAT>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ETATDAFFECTATTIONDURESULTAT]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ETATDAFFECTATTIONDURESULTAT);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
