import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompteDeResultatVersionAllegee2 } from './compte-de-resultat-version-allegee-2';

describe('CompteDeResultatVersionAllegee2', () => {
  let component: CompteDeResultatVersionAllegee2;
  let fixture: ComponentFixture<CompteDeResultatVersionAllegee2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompteDeResultatVersionAllegee2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompteDeResultatVersionAllegee2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
