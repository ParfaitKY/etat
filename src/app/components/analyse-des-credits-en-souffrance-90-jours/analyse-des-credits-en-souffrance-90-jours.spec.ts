import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyseDesCreditsEnSouffrance90Jours } from './analyse-des-credits-en-souffrance-90-jours';

describe('AnalyseDesCreditsEnSouffrance90Jours', () => {
  let component: AnalyseDesCreditsEnSouffrance90Jours;
  let fixture: ComponentFixture<AnalyseDesCreditsEnSouffrance90Jours>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyseDesCreditsEnSouffrance90Jours]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnalyseDesCreditsEnSouffrance90Jours);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
