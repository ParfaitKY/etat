import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndicateursNonFinanciersMensuel } from './indicateurs-non-financiers-mensuel';

describe('IndicateursNonFinanciersMensuel', () => {
  let component: IndicateursNonFinanciersMensuel;
  let fixture: ComponentFixture<IndicateursNonFinanciersMensuel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndicateursNonFinanciersMensuel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndicateursNonFinanciersMensuel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
