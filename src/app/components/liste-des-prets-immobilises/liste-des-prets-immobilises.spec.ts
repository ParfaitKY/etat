import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LISTEDESPRETSImmobilises } from './liste-des-prets-immobilises';

describe('LISTEDESPRETSImmobilises', () => {
  let component: LISTEDESPRETSImmobilises;
  let fixture: ComponentFixture<LISTEDESPRETSImmobilises>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LISTEDESPRETSImmobilises]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LISTEDESPRETSImmobilises);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
