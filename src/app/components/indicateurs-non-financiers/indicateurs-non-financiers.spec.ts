import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndicateursNonFinanciers } from './indicateurs-non-financiers';

describe('IndicateursNonFinanciers', () => {
  let component: IndicateursNonFinanciers;
  let fixture: ComponentFixture<IndicateursNonFinanciers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndicateursNonFinanciers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndicateursNonFinanciers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
