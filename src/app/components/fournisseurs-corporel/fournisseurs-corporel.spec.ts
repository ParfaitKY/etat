import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FournisseursCorporel } from './fournisseurs-corporel';

describe('FournisseursCorporel', () => {
  let component: FournisseursCorporel;
  let fixture: ComponentFixture<FournisseursCorporel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FournisseursCorporel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FournisseursCorporel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
