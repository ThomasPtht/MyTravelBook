# Plan de tests — My Travel Book

## 1. Objectif

Vérifier que les parcours critiques fonctionnent, que les règles de validation sont appliquées côté interface et côté serveur, et que les données des utilisateurs sont protégées.

## 2. Périmètre

### Dans le périmètre actuel

- Inscription d'un nouvel utilisateur.
- Connexion et déconnexion.
- Validation des champs Username, Email et Password.
- Unicité de l'adresse email.
- Session utilisateur et accès aux pages protégées.
- Réponses de l'API d'inscription.
- Stockage haché des mots de passe avec bcrypt.

### Hors périmètre actuel

- Performance et charge.
- Compatibilité exhaustive navigateurs et appareils.
- Audit de sécurité complet.
- Accessibilité détaillée.
- Destinations, carte et upload d'images, à documenter dans des modules séparés.

## 3. Risques principaux

| Risque | Impact | Réponse de test |
|---|---|---|
| Impossible de créer un compte ou de se connecter | Parcours principal bloqué | Cas nominaux critiques et Playwright |
| Une adresse email peut être réutilisée | Comptes incohérents | Tests d'unicité interface et API |
| Validation uniquement côté interface | Contournement par l'API | Cas API négatifs |
| Un message révèle si un compte existe | Fuite d'information | Réponse générique en cas d'échec de connexion |
| Session active après déconnexion | Accès non autorisé | Tests de session et d'accès direct |
| Mot de passe stocké ou retourné en clair | Compromission des comptes | Vérification en base et dans les réponses API |
| Double soumission | Comptes dupliqués | Test de désactivation du bouton |

## 4. Stratégie

### Tests manuels

Règles métier, valeurs limites, partitions d'équivalence et sécurité de base. Cas décrits dans `test-cases/`.

### Tests automatisés

Playwright automatise les parcours stables et critiques : CT-CMP-002, CT-CMP-006 et CT-CMP-016. Prochains candidats : CT-CMP-007, CT-CMP-017, CT-CMP-018 et CT-CMP-023.

### Tests API

CT-CMP-025 à CT-CMP-027 vérifient que le serveur applique les mêmes règles que l'interface, avec Postman puis automatisation éventuelle.

### Tests unitaires et de composants

Jest et React Testing Library couvrent les composants, en complément des tests fonctionnels.

## 5. Environnement

- Navigateur principal : Chromium via Playwright.
- Base PostgreSQL de test, initialisée par migrations et seed.
- Compte de référence créé par le seed, réservé aux tests.
- Email unique généré à chaque inscription automatisée.
- Jamais de campagne destructrice sur la production.

## 6. Critères d'entrée

- L'application démarre sans erreur bloquante.
- Migrations et seed de test appliqués.
- Cas à exécuter identifiés.
- Environnement et version connus.
- Anomalies bloquantes déjà connues listées.

## 7. Critères de sortie

- Chaque cas prévu a un résultat : réussi, échoué, bloqué ou non exécuté justifié.
- Chaque échec est relié à une anomalie ou à une explication.
- Aucune anomalie critique sans décision.
- Bilan court avec les risques restants.

## 8. Traçabilité

`Exigence → Cas de test → Script automatisé → Résultat de campagne → Anomalie`

Les identifiants CT-CMP sont repris dans les titres des tests Playwright.