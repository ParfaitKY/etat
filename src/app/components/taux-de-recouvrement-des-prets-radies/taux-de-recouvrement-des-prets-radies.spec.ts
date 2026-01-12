import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TAUXDERECOUVREMENTDESPRETSRadies } from './taux-de-recouvrement-des-prets-radies';

describe('TAUXDERECOUVREMENTDESPRETSRadies', () => {
  let component: TAUXDERECOUVREMENTDESPRETSRadies;
  let fixture: ComponentFixture<TAUXDERECOUVREMENTDESPRETSRadies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TAUXDERECOUVREMENTDESPRETSRadies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TAUXDERECOUVREMENTDESPRETSRadies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
