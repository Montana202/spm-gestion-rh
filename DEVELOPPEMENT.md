# Développer et tester SPM Gestion RH

La branche de travail est [develop](https://github.com/Montana202/spm-gestion-rh/tree/develop). Voir [les règles de contribution](AGENTS.md) avant de commencer.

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

## Publier la préversion

Vérifier la présence du bandeau TEST, les réglages sur mobile, la création d’un profil fictif, la réouverture du planning et la restauration d’une sauvegarde d’essai. Contrôler que le cache de test ne supprime aucun autre cache.

Après validation des tests, publier uniquement `dist-dev/` issu du commit vérifié sur le site privé dédié. La publication est manuelle. Vérifier la version et l’accès après chaque livraison. Le fichier `firebase-config.js` reste réservé à la production et est exclu du paquet. Sans projet Firebase de test en ligne, les saisies du site privé restent dans le navigateur.

## Passage à la production

La version stable garde les clés historiques `spm-rh-1-local` et `spm-gestion-rh-v04`, l’identité de l’application installée, le préfixe de cache de production et sa configuration Firebase. Vérifier ces éléments avec des données fictives dans une copie isolée et tester une mise à jour depuis la dernière version publiée. La fusion nécessite l’autorisation explicite du propriétaire.
