import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyseDesRisquesNetsSurLesCreditsEnRetard } from './analyse-des-risques-nets-sur-les-credits-en-retard';

describe('AnalyseDesRisquesNetsSurLesCreditsEnRetard', () => {
  let component: AnalyseDesRisquesNetsSurLesCreditsEnRetard;
  let fixture: ComponentFixture<AnalyseDesRisquesNetsSurLesCreditsEnRetard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyseDesRisquesNetsSurLesCreditsEnRetard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnalyseDesRisquesNetsSurLesCreditsEnRetard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
