# Cas de tests — Gestion des comptes

## Informations générales

- **Projet :** My Travel Book
- **Module :** Inscription et authentification
- **Niveaux de test :** Test de composant/API et test fonctionnel
- **Navigateur cible :** Navigateur moderne récent (Chrome ou Edge)
- **URL :** `/register` pour l'inscription, `/login` pour la connexion
- **Compte existant pour les tests :** `test@gmail.com / Test123!`

## Vue d'ensemble

| ID         | Cas de test                               | Priorité | Type                           | Automatisation   | Statut           |
| ---------- | ----------------------------------------- | -------- | ------------------------------ | ---------------- | ---------------- |
| CT-CMP-001 | Affichage de la page d'inscription        | Moyenne  | Fonctionnel                    | Playwright       | Prêt             |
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

## Pré-requis

- L’application est démarrée et accessible.
- La base de données est disponible.
- Aucun utilisateur n’existe avec l’adresse utilisée pour les scénarios d’inscription.
- Les mots de passe sont stockés sous forme hachée et ne sont jamais visibles en clair.

## Règles métier et techniques

- Le champ **Username** doit contenir au moins 2 caractères.
- Le champ **Email** doit respecter un format d’adresse valide.
- Le mot de passe doit contenir au moins 6 caractères.
- Le mot de passe doit contenir :
  - au moins une lettre minuscule,
  - au moins une lettre majoureuse,
  - au moins un chiffre,
  - au moins un caractère spécial.
- Une adresse email ne peut être utilisée que par un seul compte.
- Après une inscription réussie, un message de succès confirme la création du compte.
- Après une connexion réussie, l’utilisateur est redirigé vers la page d’accueil.
- Après une connexion échouée, un message d’échec est affiché.

## CT-CMP-001 — Affichage de la page d’inscription

- **Objectif :** Vérifier que la page d’inscription contient tous les éléments nécessaires.
- **Précondition :** Aucun utilisateur connecté.
- **Données :** Aucune.
- **Étapes :**
  1. Ouvrir l’URL `/register`.
- **Résultat attendu :** La page affiche le titre « Join My Travel Book ! », les champs Username, Email et Password, le bouton « Create Account » ainsi que le lien « Sign in ».
- **Priorité :** Moyenne
- **Type :** Fonctionnel

## CT-CMP-002 — Inscription valide

- **Objectif :** Vérifier qu’un nouvel utilisateur peut créer un compte avec des données valides.
- **Précondition :** L’adresse `nouveau.user@gmail.com` n’existe pas en base.
- **Données :**
  - Username : `nouveauuser`
  - Email : `nouveau.user@gmail.com`
  - Password : `Valid123!`
- **Étapes :**
  1. Ouvrir `/register`.
  2. Renseigner les trois champs avec les données valides.
  3. Cliquer sur « Create Account ».
- **Résultat attendu :** Le message « Registration successful! You can now log in. » s’affiche, le compte est créé en base sans mot de passe en clair et l’utilisateur peut ensuite se connecter.
- **Priorité :** Haute
- **Type :** Fonctionnel / Intégration

## CT-CMP-003 — Lancer une seconde soumission pendant la création

- **Objectif :** Vérifier que le bouton empêche les soumissions multiples pendant le traitement.
- **Précondition :** L’adresse email n’existe pas en base.
- **Données :** Username `doubleuser`, Email `double@gmail.com`, Password `Valid123!`.
- **Étapes :**
  1. Renseigner le formulaire.
  2. Cliquer rapidement plusieurs fois sur « Create Account ».
- **Résultat attendu :** Le bouton affiche « Creating... » et devient désactivé ; une seule création de compte est effectuée.
- **Priorité :** Moyenne
- **Type :** Fonctionnel

## CT-CMP-004 — Username trop court

- **Objectif :** Vérifier la valeur minimale du champ Username.
- **Précondition :** Aucun utilisateur connecté.
- **Données :** Username `A`, Email `short.username@gmail.com`, Password `Valid123!`.
- **Étapes :**
  1. Renseigner le formulaire.
  2. Cliquer sur « Create Account ».
- **Résultat attendu :** Aucun compte n’est créé. Le message « Username must be at least 2 characters. » est affiché.
- **Priorité :** Haute
- **Type :** Validation

## CT-CMP-005 — Limite minimale valide du Username

- **Objectif :** Vérifier l’acceptation d’un Username composé de 2 caractères.
- **Précondition :** L’adresse email n’existe pas en base.
- **Données :** Username `Al`, Email `limit.username@gmail.com`, Password `Valid123!`.
- **Étapes :**
  1. Renseigner le formulaire.
  2. Cliquer sur « Create Account ».
- **Résultat attendu :** Le compte est créé et le message de succès s’affiche.
- **Priorité :** Moyenne
- **Type :** Limite

## CT-CMP-006 — Email mal formaté

- **Objectif :** Vérifier la validation du format de l’adresse email.
- **Précondition :** Aucun utilisateur connecté.
- **Données :** Username `mailtest`, Email `email-invalide`, Password `Valid123!`.
- **Étapes :**
  1. Renseigner le formulaire.
  2. Cliquer sur « Create Account ».
- **Résultat attendu :** Aucun compte n’est créé. Le message « Please enter a valid email address. » est affiché.
- **Priorité :** Haute
- **Type :** Validation

## CT-CMP-007 — Adresse email déjà enregistrée

- **Objectif :** Vérifier qu’une adresse email ne peut pas être utilisée par plusieurs comptes.
- **Précondition :** Un compte existe avec `test@gmail.com`.
- **Données :** Username `autrecompte`, Email `test@gmail.com`, Password `Valid123!`.
- **Étapes :**
  1. Ouvrir `/register`.
  2. Renseigner les champs avec ces données.
  3. Cliquer sur « Create Account ».
- **Résultat attendu :** Le compte n’est pas créé et un message d’échec unique et explicite est affiché, sans répétition du libellé. Le comportement actuel est suivi dans l’anomalie [ANO-001](../anomalies/ANO-001-message-inscription-duplique.md).
- **Priorité :** Haute
- **Type :** Fonctionnel / API

## CT-CMP-008 — Mot de passe inférieur à 6 caractères

- **Objectif :** Vérifier la longueur minimale du mot de passe.
- **Données :** Username `pwtest`, Email `pw.short@gmail.com`, Password `A1!ab`.
- **Étapes :**
  1. Renseigner le formulaire.
  2. Cliquer sur « Create Account ».
- **Résultat attendu :** Aucun compte n’est créé. Le message « Password must be at least 6 characters. » est affiché.
- **Priorité :** Haute
- **Type :** Validation / Limite

## CT-CMP-009 — Mot de passe valide à 6 caractères

- **Objectif :** Vérifier la limite minimale valide du mot de passe.
- **Précondition :** L’adresse email n’existe pas en base.
- **Données :** Username `pwlimit`, Email `pw.limit@gmail.com`, Password `Ab1!xy`.
- **Étapes :**
  1. Renseigner le formulaire.
  2. Cliquer sur « Create Account ».
- **Résultat attendu :** Le mot de passe respecte toutes les règles et le compte est créé.
- **Priorité :** Haute
- **Type :** Limite

## CT-CMP-010 — Mot de passe ne contenant pas de majuscule

- **Objectif :** Vérifier l’obligation d’au moins une majuscule.
- **Données :** Username `pwupper`, Email `pw.upper@gmail.com`, Password `valid123!`.
- **Étapes :**
  1. Renseigner le formulaire.
  2. Cliquer sur « Create Account ».
- **Résultat attendu :** Aucun compte n’est créé. Le message indique que le mot de passe doit contenir une majuscule, une minuscule, un chiffre et un caractère spécial.
- **Priorité :** Haute
- **Type :** Validation

## CT-CMP-011 — Mot de passe ne contenant pas de minuscule

- **Objectif :** Vérifier l’obligation d’au moins une minuscule.
- **Données :** Username `pwlower`, Email `pw.lower@gmail.com`, Password `VALID123!`.
- **Étapes :**
  1. Renseigner le formulaire.
  2. Cliquer sur « Create Account ».
- **Résultat attendu :** Aucun compte n’est créé et le message de règle du mot de passe est affiché.
- **Priorité :** Haute
- **Type :** Validation

## CT-CMP-012 — Mot de passe ne contenant pas de chiffre

- **Objectif :** Vérifier l’obligation d’au moins un chiffre.
- **Données :** Username `pwdigit`, Email `pw.digit@gmail.com`, Password `ValidPwd!`.
- **Étapes :**
  1. Renseigner le formulaire.
  2. Cliquer sur « Create Account ».
- **Résultat attendu :** Aucun compte n’est créé et le message de règle du mot de passe est affiché.
- **Priorité :** Haute
- **Type :** Validation

## CT-CMP-013 — Mot de passe ne contenant pas de caractère spécial

- **Objectif :** Vérifier l’obligation d’au moins un caractère spécial.
- **Données :** Username `pwspecial`, Email `pw.special@gmail.com`, Password `Valid1234`.
- **Étapes :**
  1. Renseigner le formulaire.
  2. Cliquer sur « Create Account ».
- **Résultat attendu :** Aucun compte n’est créé et le message de règle du mot de passe est affiché.
- **Priorité :** Haute
- **Type :** Validation

## CT-CMP-014 — Champs obligatoires vides à l’inscription

- **Objectif :** Vérifier qu’aucun champ obligatoire ne peut être vide.
- **Données :** Tous les champs sont vides.
- **Étapes :**
  1. Ouvrir `/register`.
  2. Ne rien renseigner.
  3. Cliquer sur « Create Account ».
- **Résultat attendu :** Le formulaire reste affiché. Aucun appel de création n’est effectué et les messages de validation apparaissent pour les champs requis.
- **Priorité :** Haute
- **Type :** Validation

## CT-CMP-015 — Affichage de la page de connexion

- **Objectif :** Vérifier que la page de connexion contient tous les éléments nécessaires.
- **Précondition :** Aucun utilisateur connecté.
- **Étapes :**
  1. Ouvrir l’URL `/login`.
- **Résultat attendu :** La page affiche les champs Email et Password, le bouton « Sign In » et le lien « Create one ».
- **Priorité :** Moyenne
- **Type :** Fonctionnel

## CT-CMP-016 — Connexion avec des identifiants valides

- **Objectif :** Vérifier la connexion d’un utilisateur enregistré.
- **Précondition :** Le compte `test@gmail.com / Test123!` existe.
- **Données :** Email `test@gmail.com`, Password `Test123!`.
- **Étapes :**
  1. Ouvrir `/login`.
  2. Renseigner l’email et le mot de passe.
  3. Cliquer sur « Sign In ».
- **Résultat attendu :** La connexion réussit, le message « Login successful! Welcome back. » s’affiche et l’utilisateur est redirigé vers `/`.
- **Priorité :** Critique
- **Type :** Fonctionnel / Authentification

## CT-CMP-017 — Mot de passe incorrect

- **Objectif :** Vérifier qu’un mot de passe erroné ne permet pas la connexion.
- **Précondition :** Le compte `test@gmail.com` existe.
- **Données :** Email `test@gmail.com`, Password `Wrong123!`.
- **Étapes :**
  1. Ouvrir `/login`.
  2. Renseigner les données incorrectes.
  3. Cliquer sur « Sign In ».
- **Résultat attendu :** La connexion échoue. Le message « Login failed: credentials are incorrect. » s’affiche. La page reste sur `/login`.
- **Priorité :** Critique
- **Type :** Sécurité / Authentification

## CT-CMP-018 — Email inconnu

- **Objectif :** Vérifier qu’une adresse non enregistrée ne permet pas la connexion.
- **Données :** Email `inconnu@gmail.com`, Password `Valid123!`.
- **Étapes :**
  1. Ouvrir `/login`.
  2. Renseigner les données.
  3. Cliquer sur « Sign In ».
- **Résultat attendu :** La connexion échoue. Le message d’identifiants incorrects s’affiche sans révéler que l’adresse email est inconnue.
- **Priorité :** Critique
- **Type :** Sécurité / Authentification

## CT-CMP-019 — Champs obligatoires vides à la connexion

- **Objectif :** Vérifier la validation des champs requis à la connexion.
- **Données :** Email vide, Password vide.
- **Étapes :**
  1. Ouvrir `/login`.
  2. Ne rien renseigner.
  3. Cliquer sur « Sign In ».
- **Résultat attendu :** Aucun appel d’authentification n’est effectué. Les messages indiquent qu’un email valide est requis et que le mot de passe doit contenir au moins 6 caractères.
- **Priorité :** Haute
- **Type :** Validation

## CT-CMP-020 — Email invalide à la connexion

- **Objectif :** Vérifier que le formulaire de connexion rejette un email mal formaté.
- **Données :** Email `test@`, Password `Test123!`.
- **Étapes :**
  1. Ouvrir `/login`.
  2. Renseigner l’adresse invalide et le mot de passe.
  3. Cliquer sur « Sign In ».
- **Résultat attendu :** La validation côté formulaire bloque la soumission, aucun appel d’authentification n’est effectué et le message « Please enter a valid email address. » s’affiche.
- **Priorité :** Haute
- **Type :** Validation

## CT-CMP-021 — Navigation entre inscription et connexion

- **Objectif :** Vérifier les liens de navigation des pages de compte.
- **Étapes :**
  1. Depuis `/register`, cliquer sur « Sign in ».
  2. Depuis `/login`, cliquer sur « Create one ».
- **Résultat attendu :** Le premier clic ouvre `/login`, le second ouvre `/register`.
- **Priorité :** Moyenne
- **Type :** Navigation

## CT-CMP-022 — Session utilisateur après connexion

- **Objectif :** Vérifier que l’utilisateur connecté est reconnu par l’application.
- **Précondition :** Connexion réussie avec `test@gmail.com`.
- **Étapes :**
  1. Se connecter.
  2. Ouvrir la page d’accueil.
  3. Vérifier l’avatar et le menu utilisateur.
- **Résultat attendu :** L’avatar utilisateur est affiché. Son menu contient une option permettant de se déconnecter.
- **Priorité :** Haute
- **Type :** Fonctionnel

## CT-CMP-023 — Déconnexion

- **Objectif :** Vérifier la fin de session de l’utilisateur.
- **Précondition :** L’utilisateur est connecté.
- **Étapes :**
  1. Cliquer sur l’avatar utilisateur.
  2. Cliquer sur « Se déconnecter ».
- **Résultat attendu :** La session est supprimée et l’utilisateur est redirigé vers une zone accessible sans authentification.
- **Priorité :** Haute
- **Type :** Fonctionnel / Sécurité

## CT-CMP-024 — Accès direct après déconnexion

- **Objectif :** Vérifier qu’une session déconnectée n’a plus accès aux ressources protégées.
- **Précondition :** Effectuer CT-CMP-023.
- **Étapes :**
  1. Saisir directement une URL protégée dans la barre d’adresse.
  2. Rafraîchir la page.
- **Résultat attendu :** L’application n’affiche aucune donnée réservée à l’utilisateur déconnecté et redirige vers `/login`.
- **Priorité :** Haute
- **Type :** Sécurité

## CT-CMP-025 — API inscription — requête invalide

- **Objectif :** Vérifier la validation côté serveur de `/api/register`.
- **Méthode :** `POST`
- **Données :** JSON avec username `A`, email `email-invalide`, password `123`.
- **Étapes :**
  1. Envoyer la requête JSON à `/api/register` avec les données précédentes.
- **Résultat attendu :** Le code HTTP est `400`, la réponse contient `error: "Validation failed"` et les détails des champs invalides.
- **Priorité :** Haute
- **Type :** API

## CT-CMP-026 — API inscription — email déjà utilisé

- **Objectif :** Vérifier le contrôle d’unicité côté serveur.
- **Précondition :** `test@gmail.com` existe en base.
- **Méthode :** `POST`
- **Données :** Username `apiuser`, Email `test@gmail.com`, Password `Valid123!`.
- **Étapes :**
  1. Envoyer la requête JSON à `/api/register`.
- **Résultat attendu :** Le code HTTP est `400` et la réponse contient `error: "Registration failed"`. Aucun nouvel utilisateur n’est créé.
- **Priorité :** Haute
- **Type :** API

## CT-CMP-027 — API inscription — succès

- **Objectif :** Vérifier la création d’un compte via l’API.
- **Précondition :** L’adresse email est disponible.
- **Méthode :** `POST`
- **Données :** Username `apiuser`, Email `api.success@gmail.com`, Password `Valid123!`.
- **Étapes :**
  1. Envoyer la requête JSON à `/api/register`.
- **Résultat attendu :** Le code HTTP de création défini par l’API est retourné — **à confirmer dans le code ou le contrat d’API, puis figer ici une seule valeur (`200` ou `201`)** — la réponse contient les données utilisateur hors mot de passe et le compte existe en base.
- **Priorité :** Critique
- **Type :** API

## CT-CMP-028 — Sécurité du mot de passe en base

- **Objectif :** Vérifier que les mots de passe ne sont jamais enregistrés en clair.
- **Précondition :** Créer un utilisateur valide.
- **Étapes :**
  1. Inscrire un utilisateur.
  2. Consulter son enregistrement en base.
- **Résultat attendu :** Le mot de passe enregistré est haché avec bcrypt et ne correspond pas textuellement au mot de passe saisi.
- **Priorité :** Critique
- **Type :** Sécurité

## Traçabilité minimale

| Exigence                          | Cas de test             |
| --------------------------------- | ----------------------- |
| Username minimum 2 caractères     | CT-CMP-004, CT-CMP-005  |
| Email valide                      | CT-CMP-006, CT-CMP-020  |
| Email unique                      | CT-CMP-007, CT-CMP-026  |
| Mot de passe minimum 6 caractères | CT-CMP-008, CT-CMP-009  |
| Complexité du mot de passe        | CT-CMP-010 à CT-CMP-013 |
| Inscription                       | CT-CMP-002, CT-CMP-027  |
| Connexion                         | CT-CMP-016 à CT-CMP-020 |
| Session                           | CT-CMP-022 à CT-CMP-024 |
| Sécurité du stockage              | CT-CMP-028              |
