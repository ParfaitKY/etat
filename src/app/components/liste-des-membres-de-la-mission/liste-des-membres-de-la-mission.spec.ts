import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LISTEDESMEMBRESDELAMISSION } from './liste-des-membres-de-la-mission';

describe('LISTEDESMEMBRESDELAMISSION', () => {
  let component: LISTEDESMEMBRESDELAMISSION;
  let fixture: ComponentFixture<LISTEDESMEMBRESDELAMISSION>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LISTEDESMEMBRESDELAMISSION]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LISTEDESMEMBRESDELAMISSION);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
