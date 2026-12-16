# ANO-001 — Message d'échec d'inscription dupliqué et imprécis

- **Statut :** Ouverte
- **Sévérité :** Mineure
- **Priorité :** Basse
- **Module :** Inscription et authentification
- **Cas de test associé :** CT-CMP-007
- **Version / commit :** [à compléter]
- **Environnement :** local
- **Navigateur :** Chrome
- **Date de découverte :** 2026-12-16, pendant la campagne comptes

## Préconditions et données

Un compte existe déjà avec l'adresse `test@gmail.com`.

Données saisies :
- Username : `autrecompte`
- Email : `test@gmail.com`
- Password : `Valid123!`

## Étapes de reproduction

1. Ouvrir `/register`.
2. Renseigner les champs avec les données ci-dessus.
3. Cliquer sur « Create Account ».

## Résultat obtenu

Le compte n'est pas créé, le blocage est effectif. En revanche, le message affiché est dupliqué et générique :

« Registration failed: registration failed »

## Résultat attendu

Le compte n'est pas créé et un message d'échec unique et précis est affiché, par exemple :

« This email address is already in use. »

## Impact

Le contrôle métier fonctionne : aucun compte en double n'est créé. Le défaut porte uniquement sur le libellé. Le message dupliqué fait inachevé et, étant générique, il ne permet pas à l'utilisateur de comprendre que l'adresse email est déjà utilisée, donc de se corriger ou de se connecter avec son compte existant.

## Correction et retest

- **Cause identifiée :**
- **Correction apportée :**
- **Date du retest :**
- **Résultat du retest :**
- **Cas de non-régression rejoués :** CT-CMP-002, CT-CMP-006, CT-CMP-007