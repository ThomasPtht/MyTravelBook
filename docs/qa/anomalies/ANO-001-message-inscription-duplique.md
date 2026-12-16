# ANO-001 — Message d'échec d'inscription dupliqué

- **Statut :** À confirmer lors de la première campagne
- **Sévérité :** Mineure
- **Priorité :** Basse
- **Module :** Inscription et authentification
- **Cas de test associé :** CT-CMP-007
- **Version / commit :** à compléter lors de la confirmation
- **Environnement :** à compléter
- **Navigateur :** à compléter
- **Date de découverte :** 16 décembre 2026, lors de la relecture des cas de tests

## Préconditions et données

- Un compte existe déjà avec l'adresse `test@gmail.com`.
- Username saisi : `autrecompte`.
- Email saisi : `test@gmail.com`.
- Password saisi : `Valid123!`.

## Étapes de reproduction

1. Ouvrir `/register`.
2. Renseigner le Username, l'Email déjà enregistré et le Password.
3. Cliquer sur « Create Account ».

## Résultat obtenu

Le compte n'est pas créé, ce qui est correct, mais le message affiché répète le libellé d'erreur : « Registration failed: Registration failed ».

## Résultat attendu

Le compte n'est pas créé et un message unique et explicite est affiché, par exemple : « Registration failed. This email address is already in use. »

Le message ne doit pas exposer de détail technique interne.

## Impact

L'utilisateur comprend que l'inscription a échoué, mais le message dupliqué donne une impression de défaut de finition et n'explique pas clairement la cause.

## Correction et retest

- **Cause identifiée :** à compléter.
- **Correction apportée :** à compléter.
- **Date du retest :** à compléter.
- **Résultat du retest :** à compléter.
- **Cas de non-régression rejoués :** CT-CMP-002, CT-CMP-006 et CT-CMP-007.
