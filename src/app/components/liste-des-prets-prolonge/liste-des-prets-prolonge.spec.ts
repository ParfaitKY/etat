import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LISTEDESPRETSProlonge } from './liste-des-prets-prolonge';

describe('LISTEDESPRETSProlonge', () => {
  let component: LISTEDESPRETSProlonge;
  let fixture: ComponentFixture<LISTEDESPRETSProlonge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LISTEDESPRETSProlonge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LISTEDESPRETSProlonge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
