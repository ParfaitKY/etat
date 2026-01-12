import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvolutionDeLencoursDesCreditsParTerme } from './evolution-de-lencours-des-credits-par-terme';

describe('EvolutionDeLencoursDesCreditsParTerme', () => {
  let component: EvolutionDeLencoursDesCreditsParTerme;
  let fixture: ComponentFixture<EvolutionDeLencoursDesCreditsParTerme>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvolutionDeLencoursDesCreditsParTerme]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EvolutionDeLencoursDesCreditsParTerme);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
