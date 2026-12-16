# Journal des modifications — SPM Gestion RH

Historique des versions de **SPM Gestion RH**, application de gestion personnelle des horaires, des congés, des heures supplémentaires et des simulations salariales.

> **Portée de l'historique :** les versions jusqu'à **0.5.3** ont été développées et transmises sous forme d'archives avant la mise en place du dépôt GitHub. Leur historique ci-dessous est reconstitué à partir des versions de travail et de nos échanges ; il ne correspond pas à des commits GitHub individuels. Les versions **0.5.4 à 0.5.9** sont documentées par les commits du dépôt. Les dates exactes de publication des anciennes archives ne sont pas renseignées ici.
>
> **Sauvegardes :** conservez régulièrement un export JSON de vos données. La synchronisation cloud n'est pas une sauvegarde historique.

## [1.2.4-dev.16] — Développement

- Retour au comportement et à l'interface de 1.2.4-dev.14 : annulation des optimisations d'animation et de sélection du planning de dev.15, jugées peu perceptibles sur iPhone.
- Seuls le numéro de version, le cache PWA et l'historique changent par rapport à dev.14 ; tests d'origine rétablis. Données, environnement de test et production inchangés.

## [1.2.4-dev.15] — Développement

- Planning mobile : ouverture du volet en 280 ms par translation 3D seule, sans flou ni fondu animé de l'arrière-plan ; fermeture par translation seule. Réduction des animations système respectée.
- Sélection d'un jour sans reconstruire le calendrier du mois sur mobile ; état sélectionné, sous-titre et panneau de détail actualisés. Verrouillage et restauration du défilement conservés.
- Tests de logique de sélection et de verrouillage réussis en simulation. Fluidité réelle et fréquence d'affichage à mesurer sur iPhone ; aucune garantie de 60 images/s. Calculs RH et données inchangés.

## [1.2.4-dev.14] — Développement · retour à la version 1.2.4

- À la demande de l'utilisateur, rétablissement intégral de l'interface et des fonctionnalités de 1.2.4-dev.13, correspondant à la version stable 1.2.4 sur main. Retrait des changements expérimentaux 1.3.0-dev.1 à dev.4.
- Conservation de l'environnement Firebase de développement, du stockage local de test et de l'historique Git. Restauration des tests de la version 1.2.4-dev.13 et renouvellement du cache PWA. Aucun changement sur main.

## [1.3.0-dev.4] — Développement

- Graphique des indemnités : bouton « Ce mois-ci » pour retrouver et sélectionner le mois calendaire actuel (heure de Genève), sans changer l’année du reste du tableau de bord.
- Défilement horizontal conservé. Tests de retour au mois actuel, y compris depuis une autre année ; calculs et données RH inchangés.

## [1.3.0-dev.3] — Développement

- Graphique des indemnités : défilement horizontal natif avec inertie au doigt et au pavé tactile, glisser à la souris, accès clavier ; suppression des flèches.
- Six mois visibles dans une fenêtre de 24 mois renouvelée au besoin après le défilement. Passage d’année et période visible indiqués ; sélection indépendante du défilement et montant principal conservé jusqu’au choix d’un autre mois.
- Position préservée lors des actualisations du tableau de bord ; calculs et données RH inchangés. Tests de logique et de rendu HTML mis à jour ; ressenti tactile Safari à vérifier sur iPhone.

## [1.3.0-dev.2] — Développement

- Graphique des indemnités : six mois visibles, navigation mois par mois vers le passé et le futur (2026–2100), y compris le changement d’année sans modifier le reste de l’accueil.
- Mois sélectionnable au toucher ou au clavier ; montant principal mis à jour, montants au-dessus des colonnes supprimés. Affichage initial : trois mois précédents, mois actuel et deux mois à venir lorsque disponibles.
- Projections calculées avec le moteur RH existant ; aucun changement de données, de synchronisation ni de règles de calcul.
- Tests de navigation, de sélection et de limites ajoutés à la CI.

## [1.3.0-dev.1] — 16 décembre 2026 · Développement

- Premier essai de modernisation : cartes de soldes, graphique des indemnités projetées par mois de service et fenêtres de saisie.
- Illustration genevoise SVG conservée sans modification. Navigation, horaires et règles RH inchangés.
- Thèmes clair, sombre et système ; ordre et visibilité des modules de l’accueil personnalisables. Préférences locales séparées des données RH, alertes non masquables.
- Contrôles syntaxiques effectués ; tests de non-régression via CI avant publication de test. Rendu Safari iPhone et préférences à valider sur appareil.

## [1.2.4-dev.13] — 16 décembre 2026 · Développement

- Retour à un affichage immédiat lors du changement d’onglet.

## [1.2.4-dev.12] — 16 décembre 2026 · Développement

- Le contenu du nouvel onglet apparaît en 160 ms avec un léger fondu et une remontée de 5 px. Le réglage « Réduire les animations » du système désactive cet effet.

## [1.2.4-dev.11] — 16 décembre 2026 · Développement

- Paysage sur téléphone uniquement : l’en-tête (logo, compte, paramètres) défile avec la page. La barre latérale reste fixe et les marges de défilement sont adaptées.
- L’en-tête reste fixe en portrait et sur ordinateur. Aucun changement des calculs ou des données.

## [1.2.4-dev.10] — 16 décembre 2026 · Développement

- Paysage sur téléphone : largeur totale de la barre latérale limitée à 58 px CSS, sans cumuler la marge latérale iOS du côté opposé à la Dynamic Island. La marge côté Dynamic Island est conservée pour le contenu.
- Cinq onglets répartis en cinq zones de hauteur égale sur toute la hauteur utile, icônes et libellés centrés ; marges de sécurité haute et basse conservées.
- Aucun changement des calculs, des données, ni de la navigation en portrait. Rendu réel sur iPhone à vérifier.

## [1.2.4-dev.9] — 16 décembre 2026 · Développement

- CI : correction du scénario de vérification du bouton Récupération, qui sélectionne désormais un service réel ; vérification complémentaire sur un jour de repos. Le paquet applicatif reste identique.

- Téléphone en portrait : icônes et libellés des onglets descendus de 5 px, sans réduire les cibles tactiles.
- Paysage : barre latérale affinée de 76 à 60 px hors marge de sécurité ; position côté opposé à la Dynamic Island conservée.
- En-tête (marque, compte, paramètres) maintenu en haut pendant le défilement, sur mobile et ordinateur ; marges de défilement adaptées.
- Aucun changement des calculs ou données. Rendu réel sur iPhone à vérifier.

## [1.2.4-dev.8] — 16 décembre 2026 · Développement

- Planning mobile : blocage du défilement de l’arrière-plan pendant l’ouverture du volet et jusqu’à la fin de son animation de fermeture. Défilement intérieur maintenu, position de la page restaurée à la fermeture. Le verrou est limité au planning mobile.
- Tests de simulation du cycle d’ouverture, de modification, de fermeture et de restauration de la position ; validation sur iPhone physique encore nécessaire.

## [1.2.4-dev.7] — 16 décembre 2026 · Développement

- Harmonisation des libellés de récupération dans le planning, les soldes et les confirmations.
- Nature de la journée : « Absence maladie / accident », avec un avertissement lors de la saisie et dans le détail du jour sur les calculs des absences de longue durée non intégrés.
- Aucun changement des règles de calcul, des codes enregistrés ou des données existantes.

## [1.2.4-dev.6] — 16 décembre 2026 · Développement

- Planning sur téléphone : titre sur une ligne entière, année affichée sur quatre chiffres dans un sélecteur élargi, bouton Ajouter conservé sur la même ligne que l’année. Aucun changement des calculs ni des données.

## [1.2.4-dev.5] — 16 décembre 2026 · Développement

- Mobile : blocage du zoom par double-tap et pincement, défilement à un doigt conservé ; animation d’ouverture et de fermeture des volets du planning, désactivée si réduction des animations demandée.
- Navigation : barre inférieure réduite à 46 px hors zone de sécurité, avec cibles tactiles de 44 px ; en paysage sur téléphone, barre latérale orientée selon l’angle de l’écran, avec marges de sécurité. Rendu réel iPhone à vérifier.
- Planning : sélection de l’année dans l’en-tête, en complément de la sélection du mois. Sélecteurs horaires à deux colonnes, minutes 00/15/30/45. Les valeurs historiques hors quart d’heure restent sélectionnables pour éviter toute perte de précision ; aucun arrondi des données enregistrées.
- Salaire : nouvelle projection annuelle brute et nette par addition des 12 mois (13e salaire, indemnités, cotisations et allocations municipales éventuelles incluses selon les règles existantes). Les montants restent masqués lorsque la fiche est masquée.
- Arrondi du demi-13e salaire à 0,05 CHF déjà intégré depuis dev.3, conservé et testé.

## [1.2.4-dev.4] — 13 décembre 2026 · Développement

- Configuration Firebase Hosting du projet de test uniquement : publication de dist-dev après les contrôles de préparation et de non-régression.
- Autorisation des deux origines Firebase Hosting du projet spm-gestion-rh-dev, en complément du site privé existant. Aucun accès Firebase de production.
- GitHub Actions déclenché exclusivement sur les commits de develop ; pas de publication de pull requests ni de main. Clé Web de test fournie par un secret GitHub et vérifiée par empreinte.
- Le site Firebase Hosting est accessible publiquement ; il est destiné exclusivement aux données fictives, avec authentification et règles Firestore de test pour les données synchronisées.

## [1.2.4-dev.3] — 13 décembre 2026 · Développement

- Soldes de départ : suppression des deux textes d’aide redondants. Le bloc de report automatique reste visible pendant la saisie du signe négatif seul ; il précise comment utiliser la touche ±.
- Paie : chaque moitié du 13ᵉ salaire est arrondie au multiple de 0,05 CHF le plus proche avant le calcul du brut, des retenues et du net.
- Mobile : barre des cinq onglets réduite de 15 px hors zone de sécurité, avec des cibles tactiles de 46 px et les icônes conservées. Les marges du contenu et des notifications sont ajustées.
- Tests : cas du signe négatif en cours de saisie et arrondi du 13ᵉ salaire, avec comparaison de référence corrigée uniquement pour l'arrondi voulu.

## [1.2.4-dev.2] — 13 décembre 2026 · Développement

- Le site privé dispose de son propre projet Firebase. Les comptes de test et les sauvegardes synchronisées sont indépendants de la production. La base Firestore de test est à Zurich.
- Chaque compte de test peut lire et mettre à jour son propre document. Une modification concurrente suspend la synchronisation.
- Le formulaire rappelle d’utiliser un compte distinct. La préversion contrôle l’adresse du site, le projet et la clé Web avant de contacter Firebase. Les essais locaux conservent leur propre cache et leurs émulateurs.

## [1.2.4-dev.1] — 13 décembre 2026 · Développement

- Une adresse privée accueille la version de test issue de `develop`. Un bandeau TEST la distingue de l’application de production.
- Les réglages, les données locales, les sauvegardes de récupération, la session de test et le cache PWA sont séparés. Le format des sauvegardes JSON existantes est conservé.
- Les tests Firebase utilisent des comptes fictifs et des émulateurs Auth et Firestore. En l’absence de configuration Firebase de test, le site reste en mode local.
- Les consignes de contribution et les contrôles de non-régression sont intégrés au dépôt. Aucune publication sur `main` sans accord explicite.

## [1.2.3] — 13 décembre 2026

- Firebase conserve la connexion dans le même navigateur sur cet appareil. **Se déconnecter** met fin à la session et garde la copie locale.
- À l’ouverture, la synchronisation reprend si elle était active pour le même compte. L’application vérifie d’abord la version distante. En cas de modifications concurrentes, elle conserve la copie locale et attend ton choix. Les pauses et les conflits sont mémorisés.
- Dans **Compte et sauvegardes**, **Reprendre la synchronisation** apparaît au-dessus de **Charger la version distante** quand la reprise est possible.
- Après la mise à jour d’une ancienne version, il peut être nécessaire de se reconnecter et de reprendre la synchronisation une première fois. Les anciennes versions ne mémorisaient pas le choix de synchronisation.

## [1.2.2] — 13 décembre 2026

- **Compte et sauvegardes** donne directement accès à « Créer un compte ». Le formulaire d’inscription est distinct de la connexion. Les erreurs de saisie apparaissent sous les champs, sans défilement vers le bas de la page.
- Les quatre icônes de **Mes soldes** restent visibles sur petit écran. Sur l’accueil, seul **Détails** ouvre l’onglet Soldes depuis cet encadré. Le sélecteur d’année reste indépendant.
- Le dernier groupe et la rotation des week-ends se poursuivent d’une année à l’autre. La configuration ignore l’étape Tournus lorsqu’elle est déjà renseignée pour une année précédente. **Paramètres → Tournus** et **Changements de groupe** restent disponibles.
- Pour les tournus reconduits de 2026, les week-ends de semaine 1 passent à l’alternance **1 matin / 1 nuit** dès 2027. Le premier alterne avec le dernier du cycle précédent. Les affectations déjà enregistrées pour une année ou une date précise gardent la priorité.

## [1.2.1] — 13 décembre 2026

- Dans **Soldes de départ**, le solde HS doit être positif ou nul. Seul le solde du décompte des heures conserve le bouton ±. Les boutons de conversion entre heures et minutes ont été retirés.
- Les reprises, les changements de solde et les suppressions de crédits qui feraient passer les HS sous zéro sont bloqués. Les anciennes valeurs négatives restent consultables pour correction.
- **CAP et rappels** devient la cinquième étape de la configuration annuelle. Les montants sont facultatifs. Les rappels de février à novembre peuvent être adaptés mois par mois. Les montants déjà saisis sont conservés.

## [1.2.0] — 12 décembre 2026

### Mise à jour depuis la version 0.5.16

- L’application démarre en mode local. Pour retrouver une sauvegarde Firebase, ouvrir **Paramètres → Compte et sauvegardes → Utiliser mon compte** puis choisir **Charger la version distante** après connexion. Vérifier le planning avant tout envoi.
- Les sauvegardes JSON des versions 0.5.16, 1.0.0 et 1.1.0 peuvent être importées. Si une copie locale 0.5.16 est détectée, elle reste accessible dans le même menu.
- Les rubriques à valider sont indiquées sur l’accueil. Le profil est commun aux années. Le tournus, les soldes de départ et le salaire dépendent de l’année choisie.

### Planning, soldes et salaire

- Nouvelle navigation sur mobile, configuration avec retour en arrière, indication des champs manquants et saisie numérique des durées.
- Report automatique ou manuel, y compris négatif. Le travail sur un jour de repos compense le déficit heure pour heure avec les indemnités habituelles. Le rattrapage est plafonné au déficit. Toute durée supplémentaire se saisit séparément.
- Les congés sur les jours fériés et les ponts reconnus avec service planifié réduisent le décompte annuel sans toucher aux CA. Les demi-journées correspondent aux deux moitiés du service.
- Les membres du comité du syndicat disposent d’un compteur de cinq jours par an.
- Progression annuelle de l’annuité jusqu’au dernier échelon. La dernière grille disponible est indiquée lorsqu’elle sert à estimer un salaire d’une année ultérieure. Sans enfant enregistré, la fiche de salaire omet les allocations pour enfants.

## [0.5.16] — 11 décembre 2026

### Paramètres salariaux — valeurs initiales
- Classe **H** et annuité **0** sélectionnées par défaut lorsqu'aucune classe ou annuité n'a été enregistrée pour l'année.
- Champs **CAP mensuelle**, **rappel CAP** et **rappel CAP par mois** initialement vides lorsqu'aucune valeur n'a été définie. La saisie explicite de zéro reste possible.
- Les valeurs CAP déjà enregistrées dans les paramètres personnels sont conservées.
- Lorsqu'un champ CAP est laissé vide, aucun montant n'est déduit par défaut dans la simulation salariale.
- Aucun changement des données existantes ni de Firebase.

## [0.5.15] — 11 décembre 2026

### Ajouté — Allocations municipales pour enfants
- Dans **Paramètres → Salaire et déductions**, nouvelle rubrique permettant d'ajouter, de modifier ou de retirer des enfants, avec date de naissance, repère facultatif, situation à charge et dates de formation.
- Calcul mensuel indicatif de l'allocation **complémentaire municipale** selon l'art. 3 du règlement LC 21 152.8 : 100 CHF par enfant de moins de 18 ans (150 CHF à partir du troisième) ou 125 CHF pour un enfant de 16 à 25 ans en formation (175 CHF à partir du troisième).
- Montant séparé dans la **fiche de salaire**, avec total estimé après ajout de l'allocation. Les allocations cantonales ne sont pas calculées.
- Prise en compte des enfants dans la sauvegarde JSON et la synchronisation Firebase.

### Amélioré — Planning
- « Placement d'un demi-CA » renommé **« Placement de la plage »**.
- Pour les deux types de **demi-CA**, désactivation de « Plage personnalisée » et calage automatique sur la première ou la deuxième moitié du service.
- Affichage conditionnel des horaires planifiés, des horaires effectués, du compteur de récupération, de l'origine des CA et des sections de plages/HS, selon la nature de la journée.
- Horaires **effectués** visibles pour **Service** et **Formation**.

### Corrigé — Interface PC
- Case « Saisir manuellement le traitement de base » alignée à gauche de son libellé.

### Précautions réglementaires
- L'allocation calculée est indicative : le règlement exige une demande et des justificatifs auprès des RH (art. 4 et 5).
- L'annexe sur la répartition par enfant mentionnée à l'art. 3 n'était pas jointe au document fourni. Le rang est provisoirement déduit de l'ordre des naissances enregistrées.
- Le règlement ne détaille pas les incidences sur les cotisations ni les règles de prorata au mois de l'anniversaire. La simulation indique donc l'allocation **séparément du net salarial** et doit être validée avec les RH.

## [0.5.14] — 10 décembre 2026

### Optimisé — iPhone uniquement
- Sur iPhone, le bouton **Enregistrer en PDF** génère directement un PDF local depuis les lignes de la fiche de salaire affichée, sans ouvrir de page intermédiaire ni passer par le moteur d'impression du navigateur.
- Ouverture de la feuille de partage iOS (notamment **Enregistrer dans Fichiers**) lorsque celle-ci est disponible ; téléchargement direct en solution de repli.
- Sur **PC**, le bouton conserve **Imprimer / enregistrer en PDF** et la boîte de dialogue d'impression habituelle, sans aucun changement de comportement.
- Aucun changement des calculs salariaux ou des données Firebase.

### À vérifier
- Présentation et export effectifs du PDF dans Safari et la PWA iPhone ; l'export PDF direct utilise une mise en page spécifique et non une reproduction pixel par pixel du navigateur.

## [0.5.13] — 10 décembre 2026

### Corrigé
- Suppression de la page intermédiaire introduite dans l’impression de la fiche de salaire en 0.5.12, qui restait ouverte sur iPhone.
- Retour à la boîte d’impression native depuis l’application, sans recalcul de la fiche déjà affichée.
- Dans **Vacances**, le champ **« Au (inclus) »** est automatiquement réglé au **lendemain de la date « Du »** dès que celle-ci est modifiée, y compris en fin de mois ou d’année. La date de fin reste librement modifiable.

### À vérifier
- Délai de la boîte d’impression native sur iOS et sur PC, ainsi que l’apparence du PDF.

## [0.5.12] — 10 décembre 2026

### Optimisé
- Le bouton **Imprimer / enregistrer en PDF** ouvre une feuille d'impression légère contenant uniquement la fiche de salaire actuellement affichée.
- Suppression du recalcul systématique de la fiche lors de la demande d'impression, afin de limiter le temps de préparation.
- Conservation d'un bouton d'impression manuel dans la feuille isolée et repli sur l'impression classique lorsque les fenêtres sont bloquées.
- Aucun changement des calculs de salaire, de la synchronisation Firebase ou des données enregistrées.

### À vérifier
- Temps réel d'ouverture de la boîte de dialogue et comportement de la nouvelle fenêtre selon le navigateur (PC, Safari iOS, PWA installée).

## [0.5.11] — 10 décembre 2026

### Amélioré
- Dans **Planning → Modifier une journée**, toute modification du **début planifié** ou de la **fin planifiée** reporte automatiquement la même heure dans le champ **effectué** correspondant.
- Les heures effectuées restent modifiables indépendamment après ce préremplissage (retard, prolongation, etc.).
- Aucun changement des règles de comptabilisation, des compteurs ou de Firebase.

## [0.5.10] — 10 décembre 2026

### Modifié
- Désactivation du zoom tactile par **double-tap** et **pincement à deux doigts** sur iPhone, tout en conservant le défilement à un doigt.
- Renouvellement du cache de la PWA.

### Accessibilité
- La désactivation du zoom peut gêner les personnes utilisant l'agrandissement de page. Les réglages d'accessibilité d'iOS restent disponibles indépendamment de l'application.

## [0.5.9] — 10 décembre 2026

### Modifié
- Séparation du parcours **Se connecter** et du parcours **Créer un compte**.
- Le bouton « Créer un compte » ouvre désormais un formulaire spécifique avec adresse e-mail et mot de passe, validé par **« Créer »**.
- Ajout d'un bouton pour revenir à l'écran de connexion.

### Inchangé
- Comptes Firebase existants, données RH et synchronisation entre appareils.

## [0.5.8] — 10 décembre 2026

### Ajouté
- Vérification des mises à jour depuis **Paramètres**.
- Contrôle de version au retour dans l'application et option de rechargement de la version publiée.
- Actualisation du cache de la PWA.

### Limite connue
- Une PWA iOS déjà bloquée sur une ancienne version peut encore nécessiter une réinstallation après sauvegarde et vérification de la synchronisation.

## [0.5.7] — 10 décembre 2026

### Corrigé
- Débordement des champs **heure** et **date** sur iPhone/Safari par un ajustement de largeur mesuré à l'affichage.
- Réévaluation des champs lors des changements d'onglet et de taille d'écran.
- Renouvellement du cache hors connexion.

## [0.5.6] — 10 décembre 2026

### Corrigé
- Première correction CSS des largeurs des champs horaires et calendaires sur mobile.
- Limitation des dimensions des conteneurs et éléments de formulaire.

### Limite connue
- Ce correctif CSS seul n'a pas suffi sur certains écrans iPhone ; correction complétée en **0.5.7**.

## [0.5.5] — 10 décembre 2026

### Ajouté / amélioré
- Interface adaptée aux écrans de téléphone.
- Navigation fixe en bas de l'écran avec six rubriques.
- Formulaires sur une colonne et zones tactiles agrandies.
- Calendrier, indicateurs, décomptes et fiches de salaire plus lisibles sur petit écran.
- Feuille de styles mobile intégrée au cache PWA.

## [0.5.4] — 10 décembre 2026

### Ajouté
- Publication de la version avec **comptes individuels Firebase** sur GitHub Pages.
- Configuration Firebase Web, connexion par e-mail/mot de passe et stockage séparé par utilisateur dans Firestore.
- Synchronisation des données RH entre appareils et conservation d'une copie locale.
- Gestion initiale des conflits de modification et possibilité de reprendre des données locales existantes.
- Icône PWA et mise à jour du manifeste et du cache hors connexion.

### Vérifié
- L'utilisateur a confirmé un test réussi de synchronisation entre **PC et iPhone**.

### Vigilance
- Les règles Firestore doivent rester limitées aux données de l'utilisateur authentifié.
- La résolution des conflits, les scénarios hors ligne et l'isolation de deux comptes distincts nécessitent une validation plus complète avant diffusion à grande échelle.

## [0.5.3] — Prototype préparatoire, avant publication GitHub

### Ajouté
- Première architecture de comptes personnels et synchronisation cloud.
- Écrans de connexion et préparation de l'importation des sauvegardes locales.
- Fichiers de configuration Firebase et règles Firestore accompagnant le prototype.

### État
- Prototype fourni **à configurer** ; synchronisation non encore active lors de la livraison initiale.

## [0.5.2] — Version préparatoire

### Modifié
- Suppression de six passages explicatifs signalés sur des captures d'écran.
- Nettoyage de l'interface sans modification intentionnelle des calculs.
- Actualisation de la version PWA iPhone.

## [0.5.1] — Version préparatoire

### Corrigé
- Application du **renchérissement supplémentaire (%)** au traitement de base, issu de la grille ou saisi manuellement.
- Prise en compte du traitement revalorisé pour le 13e salaire et des indemnités indexables.
- Maintien de l'exclusion de l'indemnité d'uniforme de ce renchérissement.

## [0.5.0] — Version préparatoire

### Modifié
- Suppression du bloc « Rapprochement avec Module Planning » après les contrôles de calcul.
- Distinction entre solde du décompte de l'exercice et solde de l'année précédente utilisable pendant l'année en cours, sans second report.
- Fusion des congés syndicaux entiers et partiels en **« Congés syndicaux pris »**, exprimés en jours abrégés **j**.
- Simplification des intitulés des compteurs et des types de récupération.
- Suppression de lignes superflues dans le décompte.
- Présentation des CA reportés en jours.

### Ajouté
- Possibilité de saisir manuellement le **traitement de base**, indépendamment de la grille salariale disponible.

## [0.4.9] — Version préparatoire

### Ajouté / modifié
- Rotation des week-ends configurable après un changement de groupe en cours d'année.
- Simplification des libellés des paramètres, des compteurs et des choix de majoration HS (« Oui » / « Non »).
- Dates de la rubrique Vacances initialisées au 1er janvier de l'année sélectionnée.
- Harmonisation du terme « Solde CA de l'année précédente ».
- Total des congés syndicaux exprimé en jours.

### Corrigé
- Règles d'affichage à l'impression de la fiche de salaire, à l'origine d'une page blanche.

## [0.4.8] — Version préparatoire

### Corrigé
- Une **récupération d'HS** ne diminue plus les heures ordinaires comptabilisées.
- Les récupérations sont débitées du compteur concerné, séparément du décompte des services.
- Ajustement des journées de récupération entière et partielle.

### Contrôle
- Rapprochement de la sauvegarde 2026 avec les **1 808 heures** du décompte professionnel, sous réserve de l'origine des heures récupérées.

## [0.4.7] — Version préparatoire

### Ajouté
- Séparation du solde annuel de l'exercice, du solde reporté de l'année précédente et des reprises correspondantes.
- Tableau temporaire de rapprochement avec Module Planning pour analyser les écarts d'heures.

## [0.4.6] — Version préparatoire

### Modifié
- **1er mai** désigné comme jour chômé, comptabilisé selon les règles d'un service ordinaire.
- Type et majoration des HS visibles dans le planning.
- Toutes les heures d'un service commençant le **31 décembre** rattachées à l'année de début, même si le service se termine le 1er janvier.

## [0.4.5] — Version préparatoire

### Ajouté / corrigé
- Possibilité de cumuler deux demi-CA sur une journée, l'un de l'année en cours et l'autre du solde de l'année précédente.
- Plages « Première moitié du service » et « Deuxième moitié du service ».
- Affichage explicite de l'origine des CA reportés dans le planning et correction d'un libellé « undefined ».
- Choix de la majoration et note pour les HS distinctes.
- Imputation des CA reportés à leur exercice d'origine.
- Regroupement des demi-CA avec les CA entiers dans les totaux.
- Suppression du bloc « Opération ponctuelle » et de la comparaison avec la fiche réelle.

## [0.4.4] — Version préparatoire

### Modifié
- Début de l'application fixé à **2026** ; année 2025 retirée de la navigation.
- Suppression de l'importation de la grille salariale et du sélecteur de mode de calcul.
- Calcul du traitement à partir de la **classe** et de l'**annuité** pour les grilles déjà intégrées.
- Absence de grille future explicitement indiquée plutôt que supposée.

## [0.4.3 et versions antérieures] — Premiers prototypes

### Principales fonctionnalités construites progressivement
- Tournus automatique sur trois semaines et groupes de service.
- Planning mensuel avec ajustements manuels, horaires planifiés/effectués et absences.
- Gestion des CA entiers et partiels, jours fériés et congés syndicaux.
- Gestion séparée des HS, majorations et récupérations.
- Décompte annuel, reports et indicateurs du tableau de bord.
- Simulations mensuelles de salaire, 13e traitement, indemnités horaires et déductions.
- Paramètres personnels par année et export/import JSON.
- Améliorations successives de performance du planning et des décomptes.

Les changements de chaque microversion antérieure à **0.4.4** ne sont pas tous suffisamment documentés pour être attribués individuellement sans risque d'erreur.

---

## Notes techniques

- **Hébergement :** GitHub Pages.
- **Comptes et synchronisation :** Firebase Authentication et Cloud Firestore.
- **Hors ligne :** service worker et stockage local, avec limites selon les conditions de connexion.
- **Confidentialité :** ne jamais publier de sauvegarde JSON personnelle ni de clé privée sur le dépôt public.
- **Statut :** prototype indépendant de la Ville de Genève ; les décomptes et fiches de salaire restent indicatifs.

Ce journal suit les versions fonctionnelles de l'application. Les commits intermédiaires peuvent être consultés dans l'[historique GitHub](https://github.com/Montana202/spm-gestion-rh/commits/main/).
