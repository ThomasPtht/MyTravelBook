## Vue d'ensemble

| ID         | Cas de test                               | Priorité | Type                           | Automatisation   | Statut           |
| ---------- | ----------------------------------------- | -------- | ------------------------------ | ---------------- | ---------------- |
| CT-CMP-001 | Affichage de la page d'inscription        | Moyenne  | Fonctionnel                    | Playwright           | Prêt             |
| CT-CMP-002 | Inscription valide                        | Haute    | Fonctionnel / Intégration      | Playwright       | Prêt             |
| CT-CMP-003 | Seconde soumission pendant la création    | Moyenne  | Fonctionnel                    | Manuel           | Prêt             |
| CT-CMP-004 | Username trop court                       | Haute    | Validation                     | Manuel           | Prêt             |
| CT-CMP-005 | Limite minimale valide du Username        | Moyenne  | Limite                         | Manuel           | Prêt             |
| CT-CMP-006 | Email mal formaté                         | Haute    | Validation                     | Playwright       | Prêt             |
| CT-CMP-007 | Adresse email déjà enregistrée            | Haute    | Fonctionnel / API              | Manuel           | Anomalie ANO-001 |
| CT-CMP-008 | Mot de passe inférieur à 6 caractères     | Haute    | Validation / Limite            | Manuel           | Prêt             |
| CT-CMP-009 | Mot de passe valide à 6 caractères        | Haute    | Limite                         | Manuel           | Prêt             |
| CT-CMP-010 | Mot de passe sans majuscule               | Haute    | Validation                     | Manuel           | Prêt             |
| CT-CMP-011 | Mot de passe sans minuscule               | Haute    | Validation                     | Manuel           | Prêt             |
| CT-CMP-012 | Mot de passe sans chiffre                 | Haute    | Validation                     | Manuel           | Prêt             |
| CT-CMP-013 | Mot de passe sans caractère spécial       | Haute    | Validation                     | Manuel           | Prêt             |
| CT-CMP-014 | Champs obligatoires vides à l'inscription | Haute    | Validation                     | Manuel           | Prêt             |
| CT-CMP-015 | Affichage de la page de connexion         | Moyenne  | Fonctionnel                    | Manuel           | Prêt             |
| CT-CMP-016 | Connexion avec des identifiants valides   | Critique | Fonctionnel / Authentification | Playwright       | Prêt             |
| CT-CMP-017 | Mot de passe incorrect                    | Critique | Sécurité / Authentification    | Manuel           | Prêt             |
| CT-CMP-018 | Email inconnu                             | Critique | Sécurité / Authentification    | Manuel           | Prêt             |
| CT-CMP-019 | Champs obligatoires vides à la connexion  | Haute    | Validation                     | Manuel           | Prêt             |
| CT-CMP-020 | Email invalide à la connexion             | Haute    | Validation                     | Manuel           | Prêt             |
| CT-CMP-021 | Navigation entre inscription et connexion | Moyenne  | Navigation                     | Manuel           | Prêt             |
| CT-CMP-022 | Session utilisateur après connexion       | Haute    | Fonctionnel                    | Manuel           | Prêt             |
| CT-CMP-023 | Déconnexion                               | Haute    | Fonctionnel / Sécurité         | Manuel           | Prêt             |
| CT-CMP-024 | Accès direct après déconnexion            | Haute    | Sécurité                       | Manuel           | Prêt             |
| CT-CMP-025 | API inscription — requête invalide        | Haute    | API                            | Manuel / Postman | Prêt             |
| CT-CMP-026 | API inscription — email déjà utilisé      | Haute    | API                            | Manuel / Postman | Prêt             |
| CT-CMP-027 | API inscription — succès                  | Critique | API                            | Manuel / Postman | Prêt             |
| CT-CMP-028 | Sécurité du mot de passe en base          | Critique | Sécurité                       | Manuel / SQL     | Prêt             |

> Le statut concerne la conception du cas. Les résultats d'exécution sont consignés dans les campagnes, pas dans ce document.
