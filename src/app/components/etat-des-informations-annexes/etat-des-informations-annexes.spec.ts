import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ETATDESINFORMATIONSANNEXES } from './etat-des-informations-annexes';

describe('ETATDESINFORMATIONSANNEXES', () => {
  let component: ETATDESINFORMATIONSANNEXES;
  let fixture: ComponentFixture<ETATDESINFORMATIONSANNEXES>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ETATDESINFORMATIONSANNEXES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ETATDESINFORMATIONSANNEXES);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
