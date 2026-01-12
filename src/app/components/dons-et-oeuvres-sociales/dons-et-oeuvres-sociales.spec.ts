import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DONSETOEUVRESSOCIALES } from './dons-et-oeuvres-sociales';

describe('DONSETOEUVRESSOCIALES', () => {
  let component: DONSETOEUVRESSOCIALES;
  let fixture: ComponentFixture<DONSETOEUVRESSOCIALES>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DONSETOEUVRESSOCIALES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DONSETOEUVRESSOCIALES);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
