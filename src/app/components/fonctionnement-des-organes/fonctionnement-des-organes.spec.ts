import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FonctionnementDesOrganes } from './fonctionnement-des-organes';

describe('FonctionnementDesOrganes', () => {
  let component: FonctionnementDesOrganes;
  let fixture: ComponentFixture<FonctionnementDesOrganes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FonctionnementDesOrganes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FonctionnementDesOrganes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
