# Étapes de Développement - Projet DGI RDC

## Backend (Validé)
- [x] Initialisation de la base de données MySQL et création des index.
- [x] Configuration du serveur backend Node.js/Express.
- [x] Implémentation du middleware d'authentification JWT.
- [x] Développement du système de transactions SQL pour les déclarations fiscales.
- [x] Mise en place de l'ingestion asynchrone des fichiers.

## Frontend (Migration UI & Auth JWT)
- [x] Nettoyage des dépendances Clerk du template source.
- [x] Transfert des composants UI (shadcn) vers `frontend/src/components`.
- [x] Création/Optimisation du service Auth JWT (`frontend/src/lib/auth.ts`).
- [x] Migration et adaptation du Layout Dashboard (sans Clerk).
- [x] Intégration et sécurisation des pages avec JWT.

## Observabilité & Fiabilité
- [x] Vérification finale des logs et métriques (SLO) sur l'UI migrée.

## Phase 2: Finalisation des pages existantes et Saisie (Inputs)
### 0. Tableau de bord
- [x] Backend : Création des endpoints pour les statistiques réelles
- [x] Frontend : Connexion API & Remplissage dynamique
### 0. Déclarations (Liste)
- [x] Backend : Endpoint liste des déclarations (SQL)
- [x] Frontend : Connexion API & Affichage tableau dynamique
### 9. Saisie Déclaration (Input/Activité)
- [x] DB & Backend : API création déclaration (Transactions ACID) & Upload
- [x] Frontend : Formulaire de saisie & Pipeline d'upload asynchrone

## Phase 3: Gestion des Rôles (RBAC)
- [x] Mise en place de l'AuthContext (décodage et gestion état JWT)
- [x] Backend : Middleware de contrôle d'accès par rôle
- [x] Frontend : Filtrage dynamique de la Sidebar et routes par rôle

## Phase 4: Développement des Nouvelles Fonctionnalités DGI
### 1. Contribuables
- [x] Migration DB & Backend : Gestion des Contribuables
- [x] Frontend : Interface de gestion des Contribuables
### 2. Paiements
- [x] Migration DB & Backend : Système de Paiements
- [x] Frontend : Interface de suivi des Paiements
### 3. Bilans
- [x] Migration DB & Backend : Stockage Bilans
- [x] Frontend : Interface de dépôt Bilans
### 4. Inspections
- [x] Migration DB & Backend : Planification Inspections
- [x] Frontend : Interface de suivi Inspections
### 5. Rapports
- [x] Backend : Génération Rapports & Statistiques
- [x] Frontend : Interface de visualisation Rapports
### 6. Agents
- [x] Migration DB & Backend : Gestion des Agents DGI
- [x] Frontend : Interface de gestion des Agents
### 7. Alertes
- [x] Backend : Système de notification Alertes
- [x] Frontend : Interface de gestion Alertes
### 8. Aide
- [x] Backend : Gestion de la documentation/FAQ
- [x] Frontend : Interface Aide et support

## Phase 5: Finalisation et Expérience Utilisateur
- [x] Frontend : Ajout du bouton "Ajouter" dans la liste des déclarations
- [x] Frontend : Sécurisation avancée des routes par rôle (via AuthContext)
- [x] Frontend : Implémentation de la page "Paramètres" (Gestion du profil)
