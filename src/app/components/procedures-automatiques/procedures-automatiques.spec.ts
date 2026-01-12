import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProceduresAutomatiques } from './procedures-automatiques';

describe('ProceduresAutomatiques', () => {
  let component: ProceduresAutomatiques;
  let fixture: ComponentFixture<ProceduresAutomatiques>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProceduresAutomatiques]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProceduresAutomatiques);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
