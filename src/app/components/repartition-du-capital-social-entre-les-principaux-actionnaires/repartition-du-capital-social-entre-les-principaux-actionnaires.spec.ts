import { ComponentFixture, TestBed } from '@angular/core/testing';

import { REPARTITIONDUCAPITALSOCIALENTRELESPRINCIPAUXACTIONNAIRES } from './repartition-du-capital-social-entre-les-principaux-actionnaires';

describe('REPARTITIONDUCAPITALSOCIALENTRELESPRINCIPAUXACTIONNAIRES', () => {
  let component: REPARTITIONDUCAPITALSOCIALENTRELESPRINCIPAUXACTIONNAIRES;
  let fixture: ComponentFixture<REPARTITIONDUCAPITALSOCIALENTRELESPRINCIPAUXACTIONNAIRES>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [REPARTITIONDUCAPITALSOCIALENTRELESPRINCIPAUXACTIONNAIRES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(REPARTITIONDUCAPITALSOCIALENTRELESPRINCIPAUXACTIONNAIRES);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
