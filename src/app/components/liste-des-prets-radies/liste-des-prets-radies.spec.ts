import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LISTEDESPRETSRadies } from './liste-des-prets-radies';

describe('LISTEDESPRETSRadies', () => {
  let component: LISTEDESPRETSRadies;
  let fixture: ComponentFixture<LISTEDESPRETSRadies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LISTEDESPRETSRadies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LISTEDESPRETSRadies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
