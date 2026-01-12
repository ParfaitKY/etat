import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BilanVersionDevelloppeeActif } from './bilan-version-develloppee-actif';

describe('BilanVersionDevelloppeeActif', () => {
  let component: BilanVersionDevelloppeeActif;
  let fixture: ComponentFixture<BilanVersionDevelloppeeActif>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BilanVersionDevelloppeeActif]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BilanVersionDevelloppeeActif);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
