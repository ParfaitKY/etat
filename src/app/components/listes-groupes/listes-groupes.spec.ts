import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListesGroupes } from './listes-groupes';

describe('ListesGroupes', () => {
  let component: ListesGroupes;
  let fixture: ComponentFixture<ListesGroupes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListesGroupes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListesGroupes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
