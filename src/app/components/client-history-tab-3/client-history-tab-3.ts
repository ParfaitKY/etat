import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'client-history-tab-3',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './client-history-tab-3.html',
  styleUrl: './client-history-tab-3.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientHistoryTab3Component {
  billets = [
    { label: 'Billet de 1000 francs', nbre: 1, total: 1000 },
  ];
  info = {
    numeroOperation: 'VERES20250503000042',
    numeroCompte: '1000CELI00000039001',
    titulaire: 'CLIENT TEST STANDARD LAPEYRIE',
    dateOperation: '03/05/2025',
    nomRemettant: 'gh',
    piece: '00001 : 1212',
    guichet: '00000013',
    refPiece: 'gh',
    telephone: '2250554085868',
  };
  operations = [
    { libelle: 'VERSEMENT ESPECE', montant: 1000 },
  ];
  totalOperations = 1000;
  montantEnLettres = 'mille F CFA';
}

