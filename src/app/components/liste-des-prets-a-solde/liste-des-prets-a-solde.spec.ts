import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LISTEDESPRETSASolde } from './liste-des-prets-a-solde';

describe('LISTEDESPRETSASolde', () => {
  let component: LISTEDESPRETSASolde;
  let fixture: ComponentFixture<LISTEDESPRETSASolde>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LISTEDESPRETSASolde]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LISTEDESPRETSASolde);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
