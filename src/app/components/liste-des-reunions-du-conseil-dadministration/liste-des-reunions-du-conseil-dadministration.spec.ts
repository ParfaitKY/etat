import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDesReunionsDuConseilDadministration } from './liste-des-reunions-du-conseil-dadministration';

describe('ListeDesReunionsDuConseilDadministration', () => {
  let component: ListeDesReunionsDuConseilDadministration;
  let fixture: ComponentFixture<ListeDesReunionsDuConseilDadministration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDesReunionsDuConseilDadministration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDesReunionsDuConseilDadministration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
