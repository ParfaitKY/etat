import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDesPretsEnCoursDeDeblocage } from './liste-des-prets-en-cours-de-deblocage';

describe('ListeDesPretsEnCoursDeDeblocage', () => {
  let component: ListeDesPretsEnCoursDeDeblocage;
  let fixture: ComponentFixture<ListeDesPretsEnCoursDeDeblocage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDesPretsEnCoursDeDeblocage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDesPretsEnCoursDeDeblocage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
