import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LISTEDESMISSIONS } from './liste-des-missions';

describe('LISTEDESMISSIONS', () => {
  let component: LISTEDESMISSIONS;
  let fixture: ComponentFixture<LISTEDESMISSIONS>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LISTEDESMISSIONS]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LISTEDESMISSIONS);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
