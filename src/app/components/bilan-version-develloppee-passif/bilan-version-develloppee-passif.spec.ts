import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BilanVersionDevelloppeePassif } from './bilan-version-develloppee-passif';

describe('BilanVersionDevelloppeePassif', () => {
  let component: BilanVersionDevelloppeePassif;
  let fixture: ComponentFixture<BilanVersionDevelloppeePassif>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BilanVersionDevelloppeePassif]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BilanVersionDevelloppeePassif);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
