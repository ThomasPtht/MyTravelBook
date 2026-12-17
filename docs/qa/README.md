# Qualité et tests — My Travel Book

Ce dossier présente la démarche qualité appliquée à My Travel Book, projet personnel développé pour pratiquer la conception, l'exécution et l'automatisation de tests.

## Contenu

- [Plan de tests](plan-de-tests.md) : périmètre, risques, stratégie, critères d'entrée et de sortie.
- [Cas de tests — Gestion des comptes](test-cases/comptes.md) : 28 cas fonctionnels, de validation, d'API et de sécurité.
- [Campagnes d'exécution](campagnes/) : résultats datés, environnement, version testée et anomalies associées.
- [Anomalies](anomalies/) : défauts documentés avec reproduction, sévérité, correction et retest.
- [Tests Playwright](../../tests/comptes/) : scénarios automatisés reliés aux identifiants des cas de tests.

## Principes

1. Chaque exigence importante est reliée à au moins un cas de test.
2. Chaque test automatisé porte l'identifiant du cas manuel correspondant.
3. La conception des cas et leurs résultats d'exécution sont séparés.
4. Un comportement incorrect n'est jamais transformé en résultat attendu : il devient une anomalie.
5. Les données créées par les tests automatisés permettent de rejouer la campagne sans dépendre de l'exécution précédente.

## État actuel

- Module couvert en détail : inscription et authentification.
- Cas conçus : 28.
- Cas automatisés avec Playwright : CT-CMP-001, CT-CMP-002, CT-CMP-006 et CT-CMP-016, exécutés en local et en CI GitHub Actions.
- Première campagne complète exécutée le 16 décembre 2026 : 28 cas exécutés, 24 réussis, 4 échoués, 3 anomalies ouvertes (ANO-001, ANO-002, ANO-003).
- Prochaine étape : corriger les trois anomalies, retester les cas associés et leurs cas de non-régression.
