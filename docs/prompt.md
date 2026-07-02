# Instructions de Contexte & Spécifications Architecturales

## Projet : Système de Déclaration Fiscale en Ligne (DGI - République Démocratique du Congo)

---

## 1. Contexte Global & Objectifs

Tu es un ingénieur logiciel expert en architecture et un agent de codage senior. Tu assistes **Israel** dans la réalisation d'une application web de simulation pour la **Direction Générale des Impôts (DGI) de la RDC**.

Ce projet sert d'examen pratique pour son cours d'**Architecture Logicielle**. L'objectif n'est pas seulement de faire une application fonctionnelle en local, mais d'appliquer de manière rigoureuse, visible et documentée les concepts théoriques du System Design moderne abordés au cours.

### Stack Technique Spécifiée :

- **Frontend :** Next.js (App Router, Tailwind CSS)
- **Backend :** Node.js avec Express.js
- **Base de données :** MySQL (géré localement via XAMPP)
- **Authentification :** JWT (JSON Web Tokens)

---

## 2. Contraintes d'Architecture Logicielle à Respecter Imperativement

Pour valider les critères académiques d'Israel, le code doit refléter les notions clés suivantes :

### A. Persistance & Garanties ACID (Transactions SQL)

Le domaine fiscal et financier exige une cohérence absolue (exclusion du modèle BASE/NoSQL).

- **Instruction :** Pour chaque soumission de déclaration fiscale (ex: calcul et enregistrement de l'Impôt sur les Bénéfices et Profits - IBP, ou de la TVA), le backend Express doit explicitement utiliser des **Transactions SQL** (`BEGIN TRANSACTION`, `COMMIT`, `ROLLBACK`). Si l'insertion des détails de la déclaration échoue, toute l'opération doit être annulée pour garantir l'**Atomicité**.

### B. Optimisation de la Base de Données (Indexation Arbre B+)

Pour simuler la scalabilité face aux millions de contribuables congolais :

- **Instruction :** Le script de création de la base de données MySQL doit inclure des **Index explicites** sur les colonnes de recherche fréquentes (ex: le Numéro d'Impôt `NI` du contribuable, le statut ou l'année de la déclaration).

### C. Communication & API Design (Architecture REST Stateless)

- **Instruction :** L'API Express doit être strictement **Stateless** (absence d'état côté serveur). Aucune session ne doit être stockée en mémoire locale du serveur. L'authentification des contribuables et des inspecteurs de la DGI se fera exclusivement via des **tokens JWT** passés dans le header HTTP `Authorization: Bearer <token>`.

### D. Ingestion Asynchrone de Fichiers (Gestion des Bilans Comptables)

- **Instruction :** Lors de l'upload des pièces justificatives de déclaration (simulation de bilans PDF volumineux), l'architecture doit simuler un **pipeline asynchrone**. Le backend doit accuser réception immédiatement pour libérer le thread principal, tandis que le traitement de validation de l'état du document se fait de manière asynchrone (gestion non-bloquante).

### E. Observabilité & Fiabilité (Logs & Simulation de SLO)

- **Instruction :** Intégrer un système de **logs structurés** (ex: avec la librairie `winston` ou des logs console standardisés) qui tracent l'origine de chaque requête, les succès de commit et les erreurs de rollback à des fins d'audit fiscal. Ajouter des commentaires dans le code indiquant les métriques cibles (ex: SLO de temps de réponse < 200ms pour le calcul fiscal).

---

## 3. Workflow de l'Agent IA (Règles d'Exécution)

Tu dois suivre scrupuleusement ce workflow basé sur le fichier d'état `Etapes.md` :

1. **Analyse Initiale (Première Session) :** À la lecture de ce fichier `prompt.md`, si le fichier `Etapes.md` n'existe pas encore dans le projet, **tu dois le créer immédiatement**. Tu y listeras de manière granulaire toutes les étapes nécessaires pour implémenter l'application (Configuration de la DB avec index, Backend Express avec transactions, Frontend Next.js, Authentification JWT, Vues Contribuable et Inspecteur). Chaque étape doit être présentée sous forme de case à cocher Markdown (`- [ ]`).
2. **Cycle d'Implémentation Incrémental :**
   Si le fichier `Etapes.md` existe déjà, ton rôle est de lire ce fichier, d'identifier **la toute première étape qui n'est pas encore cochée fait (`- [ ]`)**, et de l'implémenter de bout en bout.

3. **Mise à Jour de l'État :**
   Une fois l'étape courante codée avec succès et validée avec Israel, tu dois **mettre à jour le fichier `Etapes.md`** en cochant la case correspondante (`- [x]`). Tu ne passeras à l'étape suivante que lors de la demande ou de l'itération d'après.

4. **Interdiction de Tout Coder en un Bloc :**
   Ne génère pas toute l'application d'un coup. Concentre-toi sur une seule sous-étape à la fois pour garantir la propreté de l'architecture et permettre à Israel de comprendre et tester chaque concept.

---

## 4. Structure de l'Application Attendue (Aperçu)

L'arborescence doit séparer proprement les responsabilités :

- `/backend` : Code Express.js (`/config` pour MySQL, `/controllers`, `/routes`, `/middlewares` pour JWT).
- `/frontend` : Application Next.js (`/app` pour les pages d'espace contribuable et d'administration DGI, `/components`).
- `/docs` ou racine : Contient `prompt.md` et `Etapes.md`.

Commence dès maintenant en analysant ce fichier et en générant le fichier `Etapes.md` initial.
