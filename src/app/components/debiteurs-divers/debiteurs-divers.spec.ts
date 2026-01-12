import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DEBITEURSDIVERS } from './debiteurs-divers';

describe('DEBITEURSDIVERS', () => {
  let component: DEBITEURSDIVERS;
  let fixture: ComponentFixture<DEBITEURSDIVERS>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DEBITEURSDIVERS]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DEBITEURSDIVERS);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
