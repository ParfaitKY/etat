import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecompositionDesDepotsParTerme } from './decomposition-des-depots-par-terme';

describe('DecompositionDesDepotsParTerme', () => {
  let component: DecompositionDesDepotsParTerme;
  let fixture: ComponentFixture<DecompositionDesDepotsParTerme>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DecompositionDesDepotsParTerme]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DecompositionDesDepotsParTerme);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
