# Développer et tester SPM Gestion RH

La branche de travail est [develop](https://github.com/Montana202/spm-gestion-rh/tree/develop). Voir [les règles de contribution](AGENTS.md) avant de commencer.

## Environnement de test

Le [site privé de développement](https://spm-gestion-rh-dev.stonyatoll8.chatgpt.site) est réservé au propriétaire. L’accès au site passe par ChatGPT. Dans l’application, ouvrir **Paramètres → Compte et sauvegardes** pour créer un compte Firebase de test distinct. Utiliser uniquement des données fictives et un mot de passe spécifique. Ne jamais importer de données RH réelles sur le site de test.

Le projet [SPM Gestion RH Dev](https://console.firebase.google.com/project/spm-gestion-rh-dev/overview) utilise le forfait Spark sans facturation, la connexion par e-mail et mot de passe et la base Firestore `(default)` de Zurich (`europe-west6`). Les règles de `firestore.dev.rules` limitent les accès à `users/{uid}/data/state` pour le titulaire du compte. Les tester sur émulateur avant de les publier uniquement sur ce projet. Ne jamais utiliser le mode d’accès public.

## Vérifier la préversion

Utiliser Node.js 22 ou 24. Les contrôles suivants ne nécessitent aucun compte.

```sh
node tools/prepare-dev.mjs
node tests/run.cjs
```

Le premier contrôle compare la version au journal, vérifie les ressources de la PWA et régénère `dist-dev/` avec les huit fichiers nécessaires. En cas de changement de l’application, mettre à jour le numéro `X.Y.Z-dev.N` et le journal, puis exécuter `node tools/prepare-dev.mjs --update-cache` avant de relancer les deux contrôles. La révision du cache dépend du contenu des fichiers.

Les tests couvrent les horaires, le passage à une autre année, les congés, les soldes, la paie, les sauvegardes, les interruptions de synchronisation et la séparation des environnements. Le moteur de référence s’exécute sur des données fictives.

## Essai local avec Firebase

Utiliser Node.js 24 et un JDK 21 ou supérieur. Installer les dépendances de test dans la copie de travail. Les commandes ci-dessous ciblent exclusivement le projet de démonstration `demo-spm-gestion-rh`.

```sh
npm install --no-save --no-package-lock --ignore-scripts firebase@10.14.1
npx -y firebase-tools@latest emulators:exec --config firebase.dev.json --only auth,firestore --project demo-spm-gestion-rh "node tests/firebase.cjs"
```

Le test crée deux comptes fictifs, vérifie les lectures et les écritures, les révisions et les refus d’accès entre comptes. Les données disparaissent à l’arrêt. Le test sous Node utilise une session en mémoire. La conservation de session du navigateur est testée séparément.

Pour un essai interactif, démarrer les émulateurs dans un terminal.

```sh
npx -y firebase-tools@latest emulators:start --config firebase.dev.json --only auth,firestore --project demo-spm-gestion-rh
```

Dans un autre terminal, servir uniquement le dossier généré.

```sh
python3 -m http.server 5000 --bind 127.0.0.1 --directory dist-dev
```

Ouvrir [le test local](http://127.0.0.1:5000/) et utiliser un compte fictif. Seules les origines de boucle locale sur le port 5000 déclenchent les émulateurs. L’authentification utilise le port 9099 et Firestore le port 8080. Fermer les deux processus après usage.

## Déploiement automatique sur Firebase Hosting

Le site de test automatique est `https://spm-gestion-rh-dev.web.app` (également accessible sur `https://spm-gestion-rh-dev.firebaseapp.com`). Contrairement au site privé ChatGPT, les fichiers statiques Firebase Hosting sont publics. Aucun jeu de données réel, compte de production ni secret administratif ne doit figurer dans le paquet. L'authentification et les règles Firestore du projet de test protègent les documents synchronisés, pas l'accès au site lui-même.

Le workflow `.github/workflows/firebase-hosting-develop.yml` s'exécute sur les pushs de `develop` exclusivement et publie uniquement `dist-dev/` dans le projet et le site `spm-gestion-rh-dev`, canal live de test, après réussite des contrôles. Ne pas activer de workflow de déploiement sur les pull requests. Les deux secrets GitHub requis sont :
- `FIREBASE_DEV_WEB_API_KEY` : uniquement le champ apiKey du SDK Web de l'application de test, dont l'empreinte est vérifiée lors de la construction.
- `FIREBASE_SERVICE_ACCOUNT_SPM_GESTION_RH_DEV` : le compte de service Hosting du projet de test, créé par l'intégration Firebase CLI.

Aucun secret ne doit être copié dans le dépôt ou les journaux. Ne pas fusionner le workflow ni la configuration Hosting de test dans main. Vérifier les domaines autorisés d'Authentication dans le projet de test et les résultats du workflow avant de considérer la préversion publiée.

## Publier la préversion sur le site privé existant

Vérifier la présence du bandeau TEST, les réglages sur mobile, la création d’un profil fictif, la réouverture du planning et la restauration d’une sauvegarde d’essai. Contrôler que le cache de test ne supprime aucun autre cache.

Pour activer la synchronisation sur le site privé, relever le champ `apiKey` de l’application **SPM Gestion RH Dev Web** dans les paramètres du projet Firebase de test. Placer uniquement ce champ dans un fichier `firebase-dev.local.json` à la racine, ignoré par Git. La clé Web du client est intégrée au paquet privé. Aucun identifiant administrateur n’est nécessaire. Le contrôle d’accès aux données repose sur Firebase Authentication et les règles Firestore.

```json
{"apiKey":"VALEUR_DU_SDK_WEB_DE_TEST"}
```

```sh
node tools/prepare-dev.mjs --online
node tests/run.cjs --online
```

La construction vérifie l’empreinte de la clé attendue. En cas de remplacement de la clé du projet de test, vérifier son origine et mettre à jour `DEV_WEB_KEY_HASH` (SHA-256 de la valeur sans saut de ligne) dans le cadre d’une nouvelle version. Sans `--online`, la construction produit le paquet local sans connexion au projet en ligne.

Après validation des tests, publier uniquement `dist-dev/` issu du commit vérifié sur le site privé dédié. La publication est manuelle. Vérifier la version et l’accès après chaque livraison. Le fichier `firebase-config.js` reste réservé à la production et est exclu du paquet. Les seules origines autorisées par la préversion à utiliser le projet de test en ligne sont le site privé existant et les deux domaines Firebase Hosting du projet de test.

## Passage à la production

La version stable garde les clés historiques `spm-rh-1-local` et `spm-gestion-rh-v04`, l’identité de l’application installée, le préfixe de cache de production et sa configuration Firebase. Vérifier ces éléments avec des données fictives dans une copie isolée et tester une mise à jour depuis la dernière version publiée. La fusion nécessite l’autorisation explicite du propriétaire.
