import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListesMembres } from './listes-membres';

describe('ListesMembres', () => {
  let component: ListesMembres;
  let fixture: ComponentFixture<ListesMembres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListesMembres]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListesMembres);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
