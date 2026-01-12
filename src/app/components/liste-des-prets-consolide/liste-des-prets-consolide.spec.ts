import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LISTEDESPRETSConsolide } from './liste-des-prets-consolide';

describe('LISTEDESPRETSConsolide', () => {
  let component: LISTEDESPRETSConsolide;
  let fixture: ComponentFixture<LISTEDESPRETSConsolide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LISTEDESPRETSConsolide]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LISTEDESPRETSConsolide);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
