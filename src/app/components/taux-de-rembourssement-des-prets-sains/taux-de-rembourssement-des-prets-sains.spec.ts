import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TAUXDEREMBOURSSEMENTDESPRETSSAINS } from './taux-de-rembourssement-des-prets-sains';

describe('TAUXDEREMBOURSSEMENTDESPRETSSAINS', () => {
  let component: TAUXDEREMBOURSSEMENTDESPRETSSAINS;
  let fixture: ComponentFixture<TAUXDEREMBOURSSEMENTDESPRETSSAINS>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TAUXDEREMBOURSSEMENTDESPRETSSAINS]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TAUXDEREMBOURSSEMENTDESPRETSSAINS);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
