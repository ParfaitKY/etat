import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FournisseursIncorporel } from './fournisseurs-incorporel';

describe('FournisseursIncorporel', () => {
  let component: FournisseursIncorporel;
  let fixture: ComponentFixture<FournisseursIncorporel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FournisseursIncorporel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FournisseursIncorporel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
