# ANO-003 — Page map accessible sans authentification, username par défaut affiché

- **Statut :** Ouverte
- **Sévérité :** Majeure
- **Priorité :** Moyenne
- **Module :** Inscription et authentification
- **Cas de test associés :** CT-CMP-023, CT-CMP-024
- **Version / commit :** [à compléter]
- **Environnement :** local
- **Navigateur :** Chrome
- **Date de découverte :** 2026-12-17, pendant la campagne comptes

## Préconditions et données

Premier scénario : l'utilisateur est connecté avec un compte valide et se trouve sur la page map.

Second scénario : aucun utilisateur connecté.

## Étapes de reproduction

Scénario 1, déconnexion depuis la page map :

1. Se connecter avec un compte valide.
2. Ouvrir la page map.
3. Cliquer sur l'avatar utilisateur.
4. Cliquer sur « Se déconnecter ».

Scénario 2, accès direct sans authentification :

1. S'assurer d'être déconnecté.
2. Saisir directement l'URL de la page map dans la barre d'adresse.
3. Rafraîchir la page.

## Résultat obtenu

Scénario 1 : aucune redirection vers `/login`. L'utilisateur reste sur la page map et un username par défaut « User » s'affiche, comme si une session était toujours active. La session est pourtant bien supprimée : en naviguant ensuite vers la page d'accueil, l'utilisateur est déconnecté.

Scénario 2 : la page map s'affiche sans authentification, avec une carte vide et le username par défaut « User ». Aucune donnée personnelle n'est visible, mais aucune redirection vers `/login` n'a lieu.

Une erreur d'hydratation apparaît dans la console du navigateur :

« A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used: [message complet à coller] »

À noter : la déconnexion depuis la page d'accueil fonctionne correctement avec redirection vers `/login`, et l'accès direct déconnecté à l'accueil redirige aussi vers `/login`. Le défaut est donc propre à la page map.

## Résultat attendu

La page map est une page protégée, au même titre que la page d'accueil :

- Après déconnexion, quelle que soit la page de départ, la session est supprimée et l'utilisateur est redirigé vers `/login`.
- En accès direct sans authentification, l'URL de la page map redirige vers `/login`.
- Aucun username, par défaut ou non, ne s'affiche une fois déconnecté, et aucune erreur n'apparaît en console.

## Impact

Aucune donnée personnelle n'est exposée : la carte affichée déconnecté est vide et la session est bien supprimée lors de la déconnexion. En revanche, la page map échappe au contrôle d'authentification appliqué aux autres pages protégées, et l'affichage d'un username par défaut laisse croire à une session active. Le parcours est incohérent selon la page d'où l'on se déconnecte, et une route non protégée peut devenir un vrai problème si du contenu personnel y est ajouté plus tard sans revoir le contrôle d'accès.

## Correction et retest

- **Cause identifiée :**
- **Correction apportée :**
- **Date du retest :**
- **Résultat du retest :**
- **Cas de non-régression rejoués :** CT-CMP-022, CT-CMP-023, CT-CMP-024
