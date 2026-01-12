import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LISTEDESPRETSEnSouffrance } from './liste-des-prets-en-souffrance';

describe('LISTEDESPRETSEnSouffrance', () => {
  let component: LISTEDESPRETSEnSouffrance;
  let fixture: ComponentFixture<LISTEDESPRETSEnSouffrance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LISTEDESPRETSEnSouffrance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LISTEDESPRETSEnSouffrance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
