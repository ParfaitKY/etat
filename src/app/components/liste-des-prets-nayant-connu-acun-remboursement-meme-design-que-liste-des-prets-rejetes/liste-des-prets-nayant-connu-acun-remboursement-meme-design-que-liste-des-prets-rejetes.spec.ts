import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LISTEDESPRETSNAYANTCONNUACUNREMBOURSEMENTMemeDesignQueListeDesPretsRejetes } from './liste-des-prets-nayant-connu-acun-remboursement-meme-design-que-liste-des-prets-rejetes';

describe('LISTEDESPRETSNAYANTCONNUACUNREMBOURSEMENTMemeDesignQueListeDesPretsRejetes', () => {
  let component: LISTEDESPRETSNAYANTCONNUACUNREMBOURSEMENTMemeDesignQueListeDesPretsRejetes;
  let fixture: ComponentFixture<LISTEDESPRETSNAYANTCONNUACUNREMBOURSEMENTMemeDesignQueListeDesPretsRejetes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LISTEDESPRETSNAYANTCONNUACUNREMBOURSEMENTMemeDesignQueListeDesPretsRejetes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LISTEDESPRETSNAYANTCONNUACUNREMBOURSEMENTMemeDesignQueListeDesPretsRejetes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
