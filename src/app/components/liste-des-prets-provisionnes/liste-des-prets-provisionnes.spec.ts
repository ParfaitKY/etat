import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LISTEDESPRETSPROVISIONNES } from './liste-des-prets-provisionnes';

describe('LISTEDESPRETSPROVISIONNES', () => {
  let component: LISTEDESPRETSPROVISIONNES;
  let fixture: ComponentFixture<LISTEDESPRETSPROVISIONNES>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LISTEDESPRETSPROVISIONNES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LISTEDESPRETSPROVISIONNES);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
