# SPM Gestion RH

Ce processus vaut pour toute intervention de ChatGPT, Codex ou d’un autre contributeur sur `Montana202/spm-gestion-rh`.

## Avant de modifier le code

1. Vérifier l’état du travail local et actualiser les références distantes. Lire le dernier commit de `origin/develop`, les changements récents et les demandes de fusion ouvertes. Avec l’API GitHub, lire explicitement la branche `develop` et son arbre au SHA obtenu.
2. Effectuer toutes les modifications et les corrections sur `develop`. Préserver le travail en cours des autres contributeurs. Si la branche a avancé, intégrer ces changements et refaire les tests.
3. Relire la tête distante avant chaque envoi. Utiliser une mise à jour conditionnelle sur le SHA vérifié, sans écrasement forcé.

## Version et validation

- Pour chaque nouvelle version, mettre à jour le titre, la version affichée et la constante VERSION dans `index.html`, puis `CHANGELOG.md` et le cache de la PWA dans `sw.js`.
- Préserver les données utilisateur, le format JSON des sauvegardes existantes et les clés locales de production lors des migrations. Tester lecture, modification et réouverture avec des données fictives.
- Avant toute publication, exécuter les tests fonctionnels et de non-régression du [guide de développement](DEVELOPPEMENT.md). Tester les parcours modifiés dans l’interface et la mise à jour de la PWA. Corriger toute régression avant publication.
- Réserver l’adresse de développement à la version testée de `develop`. Exclure les données réelles, les comptes de production et les secrets du dépôt, des tests et de l’aperçu.
- `main` est la production. Ne jamais pousser directement sur `main`, la réécrire ou programmer de fusion automatique. Une fusion de `develop` vers `main` exige la validation explicite du propriétaire pour la version concernée. Une validation antérieure ou un test réussi ne vaut pas autorisation.
- Avant une livraison autorisée, préparer la version stable sur `develop`, vérifier les paramètres propres à la production et relancer les tests. Ne jamais livrer tel quel le paquet de test en production.
