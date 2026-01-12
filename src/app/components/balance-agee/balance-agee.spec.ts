import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BalanceAgee } from './balance-agee';

describe('BalanceAgee', () => {
  let component: BalanceAgee;
  let fixture: ComponentFixture<BalanceAgee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BalanceAgee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BalanceAgee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
