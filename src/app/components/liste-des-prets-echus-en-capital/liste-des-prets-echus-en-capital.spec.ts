import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDesPretsEchusEnCapital } from './liste-des-prets-echus-en-capital';

describe('ListeDesPretsEchusEnCapital', () => {
  let component: ListeDesPretsEchusEnCapital;
  let fixture: ComponentFixture<ListeDesPretsEchusEnCapital>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDesPretsEchusEnCapital]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDesPretsEchusEnCapital);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
