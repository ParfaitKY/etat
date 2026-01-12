import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDesPretsRecus } from './liste-des-prets-recus';

describe('ListeDesPretsRecus', () => {
  let component: ListeDesPretsRecus;
  let fixture: ComponentFixture<ListeDesPretsRecus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDesPretsRecus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDesPretsRecus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
