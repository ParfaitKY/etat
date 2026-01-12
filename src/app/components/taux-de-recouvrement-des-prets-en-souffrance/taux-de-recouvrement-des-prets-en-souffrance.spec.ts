import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TAUXDERECOUVREMENTDESPRETSENSOUFFRANCE } from './taux-de-recouvrement-des-prets-en-souffrance';

describe('TAUXDERECOUVREMENTDESPRETSENSOUFFRANCE', () => {
  let component: TAUXDERECOUVREMENTDESPRETSENSOUFFRANCE;
  let fixture: ComponentFixture<TAUXDERECOUVREMENTDESPRETSENSOUFFRANCE>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TAUXDERECOUVREMENTDESPRETSENSOUFFRANCE]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TAUXDERECOUVREMENTDESPRETSENSOUFFRANCE);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
