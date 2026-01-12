import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtatDesEngagementsDeLaPeriode } from './etat-des-engagements-de-la-periode';

describe('EtatDesEngagementsDeLaPeriode', () => {
  let component: EtatDesEngagementsDeLaPeriode;
  let fixture: ComponentFixture<EtatDesEngagementsDeLaPeriode>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtatDesEngagementsDeLaPeriode]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EtatDesEngagementsDeLaPeriode);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
