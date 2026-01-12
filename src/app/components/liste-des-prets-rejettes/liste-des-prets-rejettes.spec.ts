import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDesPretsRejettes } from './liste-des-prets-rejettes';

describe('ListeDesPretsRejettes', () => {
  let component: ListeDesPretsRejettes;
  let fixture: ComponentFixture<ListeDesPretsRejettes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDesPretsRejettes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDesPretsRejettes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
