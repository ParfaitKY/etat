import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableauDeBordDuMois } from './tableau-de-bord-du-mois';

describe('TableauDeBordDuMois', () => {
  let component: TableauDeBordDuMois;
  let fixture: ComponentFixture<TableauDeBordDuMois>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableauDeBordDuMois]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableauDeBordDuMois);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
