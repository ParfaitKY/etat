import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LISTEDESCREANCESRATTACHEES } from './liste-des-creances-rattachees';

describe('LISTEDESCREANCESRATTACHEES', () => {
  let component: LISTEDESCREANCESRATTACHEES;
  let fixture: ComponentFixture<LISTEDESCREANCESRATTACHEES>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LISTEDESCREANCESRATTACHEES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LISTEDESCREANCESRATTACHEES);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
