import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDesPretsEchusEnINTERET } from './liste-des-prets-echus-en-interet';

describe('ListeDesPretsEchusEnINTERET', () => {
  let component: ListeDesPretsEchusEnINTERET;
  let fixture: ComponentFixture<ListeDesPretsEchusEnINTERET>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDesPretsEchusEnINTERET]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDesPretsEchusEnINTERET);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
