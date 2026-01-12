import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompteR2 } from './compte-r2';

describe('CompteR2', () => {
  let component: CompteR2;
  let fixture: ComponentFixture<CompteR2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompteR2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompteR2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
