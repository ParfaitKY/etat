import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeNiveauDactiviteDeLaStructure } from './le-niveau-dactivite-de-la-structure';

describe('LeNiveauDactiviteDeLaStructure', () => {
  let component: LeNiveauDactiviteDeLaStructure;
  let fixture: ComponentFixture<LeNiveauDactiviteDeLaStructure>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeNiveauDactiviteDeLaStructure]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeNiveauDactiviteDeLaStructure);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
