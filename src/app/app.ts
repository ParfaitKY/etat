import { Component } from '@angular/core';
import { ClientHistoryTab4Component } from './components/client-history-tab-4/client-history-tab-4';
import { ClientHistoryTab6Component } from './components/client-history-tab-6/client-history-tab-6';
import { CreditD } from "./components/credit-d/credit-d";
import { CompteR } from "./components/compte-r/compte-r";
import { CompteR2} from "./components/compte-ra/compte-r2";
import { FournisseursIncorporel } from "./components/fournisseurs-incorporel/fournisseurs-incorporel";
import { FournisseursCorporel } from "./components/fournisseurs-corporel/fournisseurs-corporel";
import { Institutions } from "./components/institutions/institutions";
import { ListesGroupes } from "./components/listes-groupes/listes-groupes";
import { ListesMembres } from "./components/listes-membres/listes-membres";
import { DONSETOEUVRESSOCIALES } from "./components/dons-et-oeuvres-sociales/dons-et-oeuvres-sociales";
import { FOURNISSEURSDEBITEURS } from "./components/fournisseurs-debiteurs/fournisseurs-debiteurs";
import { DEBITEURSDIVERS } from "./components/debiteurs-divers/debiteurs-divers";
import { ListeDesComptesASoldeNul } from "./components/liste-des-comptes-a-solde-nul/liste-des-comptes-a-solde-nul";
import { ListeDesComptesDansUneFourchette } from "./components/liste-des-comptes-dans-une-fourchette/liste-des-comptes-dans-une-fourchette";
import { ListeDesComptesParTranche } from "./components/liste-des-comptes-par-tranche/liste-des-comptes-par-tranche";
import { ListeDesPretsRecus } from "./components/liste-des-prets-recus/liste-des-prets-recus";
import { ListeDesPretsRejettes } from "./components/liste-des-prets-rejettes/liste-des-prets-rejettes";
import { ListeDesPretsEnCoursDeDeblocage } from "./components/liste-des-prets-en-cours-de-deblocage/liste-des-prets-en-cours-de-deblocage";
import { BalanceAgee } from "./components/balance-agee/balance-agee";
import { ListeDesPretsEchusEnCapital } from "./components/liste-des-prets-echus-en-capital/liste-des-prets-echus-en-capital";
import { ListeDesPretsEchusEnINTERET } from "./components/liste-des-prets-echus-en-interet/liste-des-prets-echus-en-interet";
import { ListeDesReunionsDuConseilDadministration } from "./components/liste-des-reunions-du-conseil-dadministration/liste-des-reunions-du-conseil-dadministration";
import { ProceduresAutomatiques } from "./components/procedures-automatiques/procedures-automatiques";
import { FicheDeSuivieDeLaTresorerie } from "./components/fiche-de-suivie-de-la-tresorerie/fiche-de-suivie-de-la-tresorerie";
import { BilanVersionDevellopee } from "./components/bilan-version-devellopee/bilan-version-devellopee";
import { HorsBilanVersionDevellopee } from "./components/hors-bilan-version-devellopee/hors-bilan-version-devellopee";
import { CompteDeResultatVersionDevellopee } from "./components/compte-de-resultat-version-devellopee/compte-de-resultat-version-devellopee";
import { ETATDAFFECTATTIONDURESULTAT } from "./components/etat-daffectattion-du-resultat/etat-daffectattion-du-resultat";
import { TableauDesEmploisEtDesRessources } from "./components/tableau-des-emplois-et-des-ressources/tableau-des-emplois-et-des-ressources";
import { EtatDesEngagementsParSignature } from "./components/etat-des-engagements-par-signature/etat-des-engagements-par-signature";
import { DETAILDUCOMPTE6221PERSONNELEXTERIEURALINSTITUTION } from "./components/detail-du-compte-6221-personnel-exterieur-a-linstitution/detail-du-compte-6221-personnel-exterieur-a-linstitution";
import { ETATDESINFORMATIONSANNEXES } from "./components/etat-des-informations-annexes/etat-des-informations-annexes";
import { ETATDESBiensDonnesEnCreditBailEtOperationsAssimilees } from "./components/etat-des-biens-donnes-en-credit-bail-et-operations-assimilees/etat-des-biens-donnes-en-credit-bail-et-operations-assimilees";
import { ETATDESRessourcesAffecteesEtDesCreditsConsentisSurRessourcesAffectees } from "./components/etat-des-ressources-affectees-et-des-credits-consentis-sur-ressources-affectees/etat-des-ressources-affectees-et-des-credits-consentis-sur-ressources-affectees";
import { SoldeIntermediareDeGestionSig } from "./components/solde-intermediare-de-gestion-sig/solde-intermediare-de-gestion-sig";
import { SoldeIntermediareDeGestionSigSuiteComponent } from "./components/solde-intermediare-de-gestion-sig-suite/solde-intermediare-de-gestion-sig-suite";
import { EtatDeDeterminationDesRatiosPrudentiels } from "./components/etat-de-determination-des-ratios-prudentiels/etat-de-determination-des-ratios-prudentiels";
import { EtatDeDeterminationDesRatiosPrudentielsDeGestionPeriodique } from "./components/etat-de-determination-des-ratios-prudentiels-de-gestion-periodique/etat-de-determination-des-ratios-prudentiels-de-gestion-periodique";
import { EtatDesPretsEtCreditsEnSouffrance } from "./components/etat-des-prets-et-credits-en-souffrance/etat-des-prets-et-credits-en-souffrance";
import { IndicateursFinanciers } from "./components/indicateurs-financiers/indicateurs-financiers";
import { IndicateursNonFinanciers } from "./components/indicateurs-non-financiers/indicateurs-non-financiers";
import { IndicateursFinanciersMensuel } from "./components/indicateurs-financiers-mensuel/indicateurs-financiers-mensuel";
import { IndicateursNonFinanciersMensuel } from "./components/indicateurs-non-financiers-mensuel/indicateurs-non-financiers-mensuel";
import { DecompositionDesDepotsParTerme } from "./components/decomposition-des-depots-par-terme/decomposition-des-depots-par-terme";
import { EvolutionDeLencoursDesCreditsParTerme } from "./components/evolution-de-lencours-des-credits-par-terme/evolution-de-lencours-des-credits-par-terme";
import { OperationsDeChange } from "./components/operations-de-change/operations-de-change";
import { BilanVersionDevelloppeeActif } from "./components/bilan-version-develloppee-actif/bilan-version-develloppee-actif";
import { BilanVersionDevelloppeePassif } from "./components/bilan-version-develloppee-passif/bilan-version-develloppee-passif";
import { PerteDesDepotsParRapportAuxCreancesRadiees } from "./components/perte-des-depots-par-rapport-aux-creances-radiees/perte-des-depots-par-rapport-aux-creances-radiees";
import { AnalyseDesCreditsEnSouffrance90Jours } from "./components/analyse-des-credits-en-souffrance-90-jours/analyse-des-credits-en-souffrance-90-jours";
import { AnalyseDesCreditsEnRetard90Jours } from "./components/analyse-des-credits-en-retard-90-jours/analyse-des-credits-en-retard-90-jours";
import { AnalyseDesRisquesNetsSurLesCreditsEnRetard } from "./components/analyse-des-risques-nets-sur-les-credits-en-retard/analyse-des-risques-nets-sur-les-credits-en-retard";
import { EtatDesEngagementsDeLaPeriode } from "./components/etat-des-engagements-de-la-periode/etat-des-engagements-de-la-periode";
import { FonctionnementDesOrganes } from "./components/fonctionnement-des-organes/fonctionnement-des-organes";
import { EtatDeLutilisationDeLaTransformationDeLepargneCollectee } from "./components/etat-de-lutilisation-de-la-transformation-de-lepargne-collectee/etat-de-lutilisation-de-la-transformation-de-lepargne-collectee";
import { TableauDeBordDuMois } from "./components/tableau-de-bord-du-mois/tableau-de-bord-du-mois";
import { SituationDesPrincipauxIndicateursDeLaCaisse } from "./components/situation-des-principaux-indicateurs-de-la-caisse/situation-des-principaux-indicateurs-de-la-caisse";
import { LeNiveauDactiviteDeLaStructure } from "./components/le-niveau-dactivite-de-la-structure/le-niveau-dactivite-de-la-structure";
import { EtatDeLencoursDesCreditsDesDixDebiteursImportants } from "./components/etat-de-lencours-des-credits-des-dix-debiteurs-importants/etat-de-lencours-des-credits-des-dix-debiteurs-importants";
import { CompteDeResultatVersionAllegee } from "./components/compte-de-resultat-version-allegee/compte-de-resultat-version-allegee";
import { CompteDeResultatVersionAllegee2 } from "./components/compte-de-resultat-version-allegee-2/compte-de-resultat-version-allegee-2";
import { TAUXDEREMBOURSSEMENTDESPRETSSAINS } from "./components/taux-de-rembourssement-des-prets-sains/taux-de-rembourssement-des-prets-sains";

import { TAUXDERECOUVREMENTDESPRETSENSOUFFRANCE } from "./components/taux-de-recouvrement-des-prets-en-souffrance/taux-de-recouvrement-des-prets-en-souffrance";
import { TAUXDERECOUVREMENTDESPRETSRadies } from "./components/taux-de-recouvrement-des-prets-radies/taux-de-recouvrement-des-prets-radies";
import { LISTEDESPRETSConsolide } from "./components/liste-des-prets-consolide/liste-des-prets-consolide";
import { LISTEDESPRETSEnSouffrance } from "./components/liste-des-prets-en-souffrance/liste-des-prets-en-souffrance";
import { LISTEDESPRETSProlonge } from "./components/liste-des-prets-prolonge/liste-des-prets-prolonge";
import { LISTEDESPRETSImmobilises } from "./components/liste-des-prets-immobilises/liste-des-prets-immobilises";
import { LISTEDESPRETSASolde } from "./components/liste-des-prets-a-solde/liste-des-prets-a-solde";
import { ENCOURSDESCREDITSDESAGENTSRELEVANTDESAUTORITESDECONTROLEMINISTERECHARGEDESFINANCESBCEAOETCOMMISSIONBANCAIREDELUEMOA } from "./components/encours-des-credits-des-agents-relevant-des-autorites-de-controle-ministere-charge-des-finances-bceao-et-commission-bancaire-de-luemoa/encours-des-credits-des-agents-relevant-des-autorites-de-controle-ministere-charge-des-finances-bceao-et-commission-bancaire-de-luemoa";
import { ETATDELENCOURSTOTALDESCREDITSAUXDIRIGEANTSPERSONNELSETAUTRESPERSONNESLIEES } from "./components/etat-de-lencours-total-des-credits-aux-dirigeants-personnels-et-autres-personnes-liees/etat-de-lencours-total-des-credits-aux-dirigeants-personnels-et-autres-personnes-liees";
import { ETATDETRAITEMENTETDELAREEVALUATION } from "./components/etat-de-traitement-et-de-la-reevaluation/etat-de-traitement-et-de-la-reevaluation";
import { ETATDESBIENSDETENUSDANSLECADREDELACLAUSEDERESERVEDEPROPRETE } from "./components/etat-des-biens-detenus-dans-le-cadre-de-la-clause-de-reserve-de-proprete/etat-des-biens-detenus-dans-le-cadre-de-la-clause-de-reserve-de-proprete";
import { ETATDESBIENSDETENUSDANSLECADREDELACONCESSION } from "./components/etat-des-biens-detenus-dans-le-cadre-de-la-concession/etat-des-biens-detenus-dans-le-cadre-de-la-concession";
import { LISTEDEPRESENCEDESREUNIONSDUCONSEILDADMINISTRATION } from "./components/liste-de-presence-des-reunions-du-conseil-dadministration/liste-de-presence-des-reunions-du-conseil-dadministration";
import { LISTEDESCREANCESRATTACHEES } from "./components/liste-des-creances-rattachees/liste-des-creances-rattachees";
import { LISTEDESMEMBRESDELAMISSION } from "./components/liste-des-membres-de-la-mission/liste-des-membres-de-la-mission";
import { LISTEDESMISSIONS } from "./components/liste-des-missions/liste-des-missions";
import { LISTEDESPRETSPROVISIONNES } from "./components/liste-des-prets-provisionnes/liste-des-prets-provisionnes";
import { REPARTITIONDUCAPITALSOCIALENTRELESPRINCIPAUXACTIONNAIRES } from "./components/repartition-du-capital-social-entre-les-principaux-actionnaires/repartition-du-capital-social-entre-les-principaux-actionnaires";

@Component({
  selector: 'app-root',
  imports: [ClientHistoryTab4Component, ClientHistoryTab6Component, CreditD, CompteR, CompteR2, FournisseursIncorporel, FournisseursCorporel, Institutions, ListesGroupes, ListesMembres, DONSETOEUVRESSOCIALES, FOURNISSEURSDEBITEURS, DEBITEURSDIVERS, ListeDesComptesASoldeNul, ListeDesComptesDansUneFourchette, ListeDesComptesParTranche, ListeDesPretsRecus, ListeDesPretsRejettes, ListeDesPretsEnCoursDeDeblocage, BalanceAgee, ListeDesPretsEchusEnCapital, ListeDesPretsEchusEnINTERET, ListeDesReunionsDuConseilDadministration, ProceduresAutomatiques, FicheDeSuivieDeLaTresorerie, BilanVersionDevellopee, HorsBilanVersionDevellopee, CompteDeResultatVersionDevellopee, ETATDAFFECTATTIONDURESULTAT, TableauDesEmploisEtDesRessources, EtatDesEngagementsParSignature, DETAILDUCOMPTE6221PERSONNELEXTERIEURALINSTITUTION, ETATDESINFORMATIONSANNEXES, ETATDESBiensDonnesEnCreditBailEtOperationsAssimilees, ETATDESRessourcesAffecteesEtDesCreditsConsentisSurRessourcesAffectees, SoldeIntermediareDeGestionSig, SoldeIntermediareDeGestionSigSuiteComponent, EtatDeDeterminationDesRatiosPrudentiels, EtatDeDeterminationDesRatiosPrudentielsDeGestionPeriodique, EtatDesPretsEtCreditsEnSouffrance, IndicateursFinanciers, IndicateursNonFinanciers, IndicateursFinanciersMensuel, IndicateursNonFinanciersMensuel, DecompositionDesDepotsParTerme, EvolutionDeLencoursDesCreditsParTerme, OperationsDeChange, BilanVersionDevelloppeeActif, BilanVersionDevelloppeePassif, PerteDesDepotsParRapportAuxCreancesRadiees, AnalyseDesCreditsEnSouffrance90Jours, AnalyseDesCreditsEnRetard90Jours, AnalyseDesRisquesNetsSurLesCreditsEnRetard, EtatDesEngagementsDeLaPeriode, FonctionnementDesOrganes, EtatDeLutilisationDeLaTransformationDeLepargneCollectee, TableauDeBordDuMois, SituationDesPrincipauxIndicateursDeLaCaisse, LeNiveauDactiviteDeLaStructure, EtatDeLencoursDesCreditsDesDixDebiteursImportants, CompteDeResultatVersionAllegee, CompteDeResultatVersionAllegee2, TAUXDEREMBOURSSEMENTDESPRETSSAINS, TAUXDERECOUVREMENTDESPRETSENSOUFFRANCE, TAUXDERECOUVREMENTDESPRETSRadies, LISTEDESPRETSConsolide, LISTEDESPRETSEnSouffrance, LISTEDESPRETSProlonge, LISTEDESPRETSImmobilises, LISTEDESPRETSASolde, ENCOURSDESCREDITSDESAGENTSRELEVANTDESAUTORITESDECONTROLEMINISTERECHARGEDESFINANCESBCEAOETCOMMISSIONBANCAIREDELUEMOA, ETATDELENCOURSTOTALDESCREDITSAUXDIRIGEANTSPERSONNELSETAUTRESPERSONNESLIEES, ETATDETRAITEMENTETDELAREEVALUATION, ETATDESBIENSDETENUSDANSLECADREDELACLAUSEDERESERVEDEPROPRETE, ETATDESBIENSDETENUSDANSLECADREDELACONCESSION, LISTEDEPRESENCEDESREUNIONSDUCONSEILDADMINISTRATION, LISTEDESCREANCESRATTACHEES, LISTEDESMEMBRESDELAMISSION, LISTEDESMISSIONS, LISTEDESPRETSPROVISIONNES, REPARTITIONDUCAPITALSOCIALENTRELESPRINCIPAUXACTIONNAIRES],

  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
