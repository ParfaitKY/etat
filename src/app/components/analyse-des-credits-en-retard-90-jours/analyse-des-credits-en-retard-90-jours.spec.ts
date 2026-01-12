import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyseDesCreditsEnRetard90Jours } from './analyse-des-credits-en-retard-90-jours';

describe('AnalyseDesCreditsEnRetard90Jours', () => {
  let component: AnalyseDesCreditsEnRetard90Jours;
  let fixture: ComponentFixture<AnalyseDesCreditsEnRetard90Jours>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyseDesCreditsEnRetard90Jours]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnalyseDesCreditsEnRetard90Jours);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
