import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndicateursFinanciers } from './indicateurs-financiers';

describe('IndicateursFinanciers', () => {
  let component: IndicateursFinanciers;
  let fixture: ComponentFixture<IndicateursFinanciers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndicateursFinanciers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndicateursFinanciers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
