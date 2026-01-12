import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'client-history-tab-6',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './client-history-tab-6.html',
  styleUrl: './client-history-tab-6.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientHistoryTab6Component {
  headerLeft = {
    nature: 'COMPTE EPARGNE',
    periode: 'Relevé du 01/01/2025 au 03/06/2025',
  };

  headerRight = {
    client1: 'CLIENT TEST STANDARD LAPEYRIE',
    client2: 'CLIENT TEST STANDARD LAPEYRIE',
    client3: 'bly39',
    adresse1: 'COCODY',
    adresse2: 'CÔTE D\'IVOIRE',
  };

  rib = {
    banque: '40021',
    agence: '01000',
    compte: '000000000039',
    cle: '60',
    iban: 'GA21 4002 1010 0521 4086 0020 157',
    bic: 'ORBKGAILXXX',
  };

  ancienSoldeLabel = 'Ancien solde au 31/12/2024';

  lignes = [
    { date: '28/02/2025', dateValeur: '', libelle: 'VERSEMENT ESPECE EFFECTUE PAR : CCC', pointService: 'AGENCE PREMIUM', reference: 'VERES20250228000199', debit: 0, credit: 1000000, solde: 1000000 },
    { date: '28/02/2025', dateValeur: '', libelle: 'VERSEMENT ESPECE EFFECTUE PAR : DD0454', pointService: 'AGENCE PREMIUM', reference: 'VERES20250228000201', debit: 0, credit: 1000, solde: 1001000 },
    { date: '28/02/2025', dateValeur: '', libelle: 'REGLEMENT DES FRAIS SUR CREDIT', pointService: 'AGENCE PREMIUM', reference: 'REFC20250228000203', debit: 1000, credit: 0, solde: 1000000 },
    { date: '28/02/2025', dateValeur: '', libelle: 'DEBLOCAGE CREDIT ORDINAIRE / DEPOT DE GARANTIE', pointService: 'AGENCE PREMIUM', reference: 'DEBLC20250228000211', debit: 10000, credit: 0, solde: 990000 },
    { date: '28/02/2025', dateValeur: '', libelle: 'DEBLOCAGE CREDIT ORDINAIRE RETRAIT PAR CHÈQUE', pointService: 'AGENCE PREMIUM', reference: 'DEBLC20250228000211', debit: 100000, credit: 0, solde: 890000 },
    { date: '28/02/2025', dateValeur: '', libelle: 'VIREMENT COMPTE COMPTE | Mobile : DE 1000CELI00000039001 VERS 1000CCH00000000001', pointService: 'AGENCE LA PEYRIE 2', reference: 'VIRCC20250228000219', debit: 1000, credit: 0, solde: 889000 },
    { date: '28/02/2025', dateValeur: '', libelle: 'VIREMENT COMPTE COMPTE | Mobile : DE 1000CELI00000039001 VERS 1000CCH00000000001', pointService: 'AGENCE LA PEYRIE 2', reference: 'VIRCC20250228000220', debit: 1000, credit: 0, solde: 888000 },
    { date: '28/02/2025', dateValeur: '', libelle: 'VIREMENT COMPTE COMPTE | Mobile : DE 1000CELI00000039001 VERS 1000CCH00000000001', pointService: 'AGENCE LA PEYRIE 2', reference: 'VIRCC20250228000221', debit: 1000, credit: 0, solde: 887000 },
    { date: '28/02/2025', dateValeur: '', libelle: 'VIREMENT COMPTE COMPTE | Mobile : DE 1000CELI00000039001 VERS 1000CCH00000000001', pointService: 'AGENCE LA PEYRIE 2', reference: 'VIRCC20250228000222', debit: 1000, credit: 0, solde: 886000 },
    { date: '28/02/2025', dateValeur: '', libelle: 'VIREMENT COMPTE COMPTE | Mobile : DE 1000CELI00000039001 VERS 1000CCH00000000001', pointService: 'AGENCE LA PEYRIE 2', reference: 'VIRCC20250228000224', debit: 1000, credit: 0, solde: 884000 },
  ];
}
