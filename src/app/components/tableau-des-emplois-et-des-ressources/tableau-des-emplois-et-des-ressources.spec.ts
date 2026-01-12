import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableauDesEmploisEtDesRessources } from './tableau-des-emplois-et-des-ressources';

describe('TableauDesEmploisEtDesRessources', () => {
  let component: TableauDesEmploisEtDesRessources;
  let fixture: ComponentFixture<TableauDesEmploisEtDesRessources>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableauDesEmploisEtDesRessources]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableauDesEmploisEtDesRessources);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
