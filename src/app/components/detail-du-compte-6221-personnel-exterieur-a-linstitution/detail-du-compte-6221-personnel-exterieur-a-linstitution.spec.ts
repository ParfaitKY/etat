import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DETAILDUCOMPTE6221PERSONNELEXTERIEURALINSTITUTION } from './detail-du-compte-6221-personnel-exterieur-a-linstitution';

describe('DETAILDUCOMPTE6221PERSONNELEXTERIEURALINSTITUTION', () => {
  let component: DETAILDUCOMPTE6221PERSONNELEXTERIEURALINSTITUTION;
  let fixture: ComponentFixture<DETAILDUCOMPTE6221PERSONNELEXTERIEURALINSTITUTION>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DETAILDUCOMPTE6221PERSONNELEXTERIEURALINSTITUTION]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DETAILDUCOMPTE6221PERSONNELEXTERIEURALINSTITUTION);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
