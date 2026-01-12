import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperationsDeChange } from './operations-de-change';

describe('OperationsDeChange', () => {
  let component: OperationsDeChange;
  let fixture: ComponentFixture<OperationsDeChange>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OperationsDeChange]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OperationsDeChange);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
