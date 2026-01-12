import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtatDesPretsEtCreditsEnSouffrance } from './etat-des-prets-et-credits-en-souffrance';

describe('EtatDesPretsEtCreditsEnSouffrance', () => {
  let component: EtatDesPretsEtCreditsEnSouffrance;
  let fixture: ComponentFixture<EtatDesPretsEtCreditsEnSouffrance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtatDesPretsEtCreditsEnSouffrance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EtatDesPretsEtCreditsEnSouffrance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
