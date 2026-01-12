import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'client-history-tab-2',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './client-history-tab-2.html',
  styleUrl: './client-history-tab-2.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientHistoryTab2Component {
  title = '100000005 - NGOMA Georges-Junior';
  agences = ['1000 - TEST LAPEYRIE'];
  pointsService = ['100000001 - AGENCE PREMIUM'];
  menusPrincipaux = ['GUICHET'];
  menus = [
    'CRÉATION DE COMPTE CLIENT OU MEMBRE',
    'OPERATION DE GUICHET SUR MEMBRE',
    'OPERATION DE GUICHET: SAISIE CAISSE',
    'EDITION DE COMPTE MEMBRE',
    'EDITION DU GUICHET',
    'VIREMENT COMPTE A COMPTE',
    'GUICHET TIERS',
    'OPERATIONS SUR COMPTE MEMBRE',
    'REDITION DE GUICHET',
    'OPERATIONS SUR COMPTE TIERS',
    "SIMULATION D'INTERET SUR EPARGNE",
    'RELEVE DE COMPTE SUR MEMBRE',
    'RELEVE DE COMPTE SUR TIERS',
    'REGLEMENT SUR IMMO. (GUICHET)',
    'SAISIE DES OD. SUR MEMBRES (AVEC COMPTE CLIENT ASSOCIE)',
    'GUICHET EPARGNANT JOURNALIER',
    'SAISIE DES MEMBRES (SANS COMPTE CLIENT ASSOCIE)',
    'EDITION COMPTE INSTUITION',
    'CREATION EPARGNE TIERS',
    'CREATION EPARGNE MEMBRE',
    'CORRECTION MONNAIE',
    'RELEVE MONNAIE',
    'OPERATION SUR COMPTE MOBILE MONEY',
    'GUICHET COMPTE MOBILE MONEY',
    'ARRETE DE CAISSE',
    'MONNAIE',


    
    
  ];
  menusDeroulant = ['OPERATIONS DIVERS'];
}
