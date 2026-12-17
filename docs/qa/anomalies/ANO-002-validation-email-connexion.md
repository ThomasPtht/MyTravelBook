# ANO-002 — Absence de validation du format d'email à la connexion

- **Statut :** Ouverte
- **Sévérité :** Mineure
- **Priorité :** Basse
- **Module :** Inscription et authentification
- **Cas de test associé :** CT-CMP-020
- **Version / commit :** [à compléter]
- **Environnement :** local
- **Navigateur :** Chrome
- **Date de découverte :** 2026-12-17, pendant la campagne comptes

## Préconditions et données

Aucun utilisateur connecté.

Données saisies :
- Email : `test@`
- Password : `Test123!`

## Étapes de reproduction

1. Ouvrir `/login`.
2. Renseigner l'adresse email invalide et le mot de passe.
3. Cliquer sur « Sign In ».

## Résultat obtenu

La connexion est refusée, mais le formulaire ne bloque pas la soumission : l'appel d'authentification `credentials` est envoyé et répond 401 (vérifié dans l'onglet Réseau des DevTools). Le message affiché est :

« Login failed: credentials are incorrect. »

## Résultat attendu

La validation côté formulaire bloque la soumission, aucun appel d'authentification n'est effectué et le message suivant s'affiche :

« Please enter a valid email address. »

## Impact

Aucune faille d'accès : la connexion est bien refusée. En revanche, l'utilisateur n'est pas informé que le format de son email est invalide ; le message lui fait croire à un problème d'identifiants, ce qui peut l'amener à vérifier son mot de passe plutôt que son adresse. Un appel d'authentification inutile est également émis pour une saisie manifestement invalide.

## Correction et retest

- **Cause identifiée :**
- **Correction apportée :**
- **Date du retest :**
- **Résultat du retest :**
- **Cas de non-régression rejoués :** CT-CMP-016, CT-CMP-019, CT-CMP-020