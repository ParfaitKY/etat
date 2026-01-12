import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndicateursFinanciersMensuel } from './indicateurs-financiers-mensuel';

describe('IndicateursFinanciersMensuel', () => {
  let component: IndicateursFinanciersMensuel;
  let fixture: ComponentFixture<IndicateursFinanciersMensuel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndicateursFinanciersMensuel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndicateursFinanciersMensuel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
