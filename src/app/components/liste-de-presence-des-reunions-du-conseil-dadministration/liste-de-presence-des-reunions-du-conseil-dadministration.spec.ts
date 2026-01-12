import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LISTEDEPRESENCEDESREUNIONSDUCONSEILDADMINISTRATION } from './liste-de-presence-des-reunions-du-conseil-dadministration';

describe('LISTEDEPRESENCEDESREUNIONSDUCONSEILDADMINISTRATION', () => {
  let component: LISTEDEPRESENCEDESREUNIONSDUCONSEILDADMINISTRATION;
  let fixture: ComponentFixture<LISTEDEPRESENCEDESREUNIONSDUCONSEILDADMINISTRATION>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LISTEDEPRESENCEDESREUNIONSDUCONSEILDADMINISTRATION]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LISTEDEPRESENCEDESREUNIONSDUCONSEILDADMINISTRATION);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
