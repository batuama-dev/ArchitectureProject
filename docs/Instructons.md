# Instructions de Refonte UI/UX : Intégration du Nouveau Template Professionnel

## Objectif

Nous passons à la phase de refonte globale du frontend. Tu dois abandonner l'ancien dossier `/frontend` et reconstruire l'application au sein du nouveau dossier template **`next-shadcn-dashboard-starter-main`** situé à la racine du projet.

Ta mission est d'injecter la logique de communication avec notre API Express existante tout en corrigeant les lacunes fonctionnelles détectées lors de ton audit, sous une charte graphique digne de la DGI RDC.

---

## 1. Charte Graphique & Identité Visuelle (Strict)

L'application doit renvoyer une image solennelle, étatique et épurée.

- **Thème :** Fond blanc dominant haut de gamme. Les zones de contenu et les cartes doivent être aérées.
- **Couleurs :** Utilise le rouge vif issu du fichier `DGI_logo.png` (Code HEX : `#FF0000`) **uniquement en faible quantité** pour les accents stratégiques (boutons d'action principaux, états actifs de la sidebar, bordures de focus). Configure cette couleur sous le nom `dgiRed` dans ton fichier de configuration Tailwind / Shadcn (`globals.css` ou `tailwind.config`).
- **Logo :** Place le fichier `DGI_logo.png` dans le dossier `/public/image`. Il doit trôner fièrement en haut de la barre latérale unique (plus de double barre latérale).
- **Zéro Émoji :** Interdiction totale d'utiliser des emojis dans l'interface. Utilise exclusivement les icônes de la librairie `lucide-react` intégrée à Shadcn.

---

## 2. Corrections Techniques Importantes & Architecture

### A. Résolution du Bug de Session & Middleware

- Modifie la page de connexion (`/login`) pour qu'à la réception du JWT, le token soit stocké à la fois dans le `localStorage` ET dans un **Cookie HTTP** côté client. Cela permettra au middleware Next.js (`request.cookies.get('token')`) de valider l'accès sans bloquer l'utilisateur.
- **Session active :** Crée un hook ou un contexte d'authentification qui appelle une route `/api/auth/me` (ou extrait le payload du JWT) pour récupérer le rôle (`contribuable` ou `inspecteur`) et le nom de l'utilisateur connecté afin de supprimer tout ID écrit en dur (`contribuable_id: 1`).
- **Formulaire d'inscription :** Puisque le backend n'a pas de route de création de compte, retire ou désactive proprement le lien d'inscription de la page de login. Ajoute une note claire indiquant que les comptes contribuables sont créés par la DGI.

### B. Pagination & Affichage des Données

- Toutes les tables de l'application (Historique des déclarations, Liste d'audit de l'inspecteur) doivent obligatoirement implémenter une pagination visuelle fonctionnelle (`Page 1 sur X`) en exploitant les composants de table de Shadcn UI.

---

## 3. Implémentation des Deux Espaces Applicatifs

### Éspace A : L'Espace Contribuable (Axe Déclarant)

1. **Tableau de Bord / Historique :** Connecte la table au backend pour récupérer dynamiquement les vraies déclarations du contribuable connecté avec leur statut en temps réel.
2. **Formulaires Fiscaux Avancés (Shadcn Forms) :** Remplace le champ texte simpliste par deux formulaires guidés :
   - **Formulaire IBP :** Champs pour _Chiffre d'affaires_ et _Charges d'exploitation_. Calcule automatiquement à l'écran le _Bénéfice Imposable_ et l'impôt estimé à 30% avant la soumission.
   - **Formulaire TVA :** Champs pour _Opérations imposables_. Calcule automatiquement la TVA collectée à 16%.
3. **Pipeline Asynchrone :** Lors du téléversement du bilan comptable (PDF), affiche immédiatement un message de succès d'envoi. Dans le tableau des déclarations, le statut du document doit afficher un badge dynamique : `"Bilan reçu - Traitement en cours"` (simulant le travail de `fileProcessor.js`), passant ensuite à `"Validé"` ou `"Échec"`.

### Éspace B : L'Espace Inspecteur DGI (Axe Audit Fiscal - Manquant)

Crée un affichage conditionnel ou des routes dédiées aux inspecteurs :

1. **Dashboard de l'Inspecteur :** Cartes statistiques résumant la somme totale des impôts validés (recettes de l'État) et le nombre de dossiers en attente.
2. **Console d'Audit :** Une table listant toutes les déclarations de la base de données. Au clic sur une ligne, l'inspecteur accède aux détails, peut télécharger/visualiser le PDF associé, et dispose de deux boutons : `Valider la déclaration` et `Rejeter la déclaration`. Ces boutons doivent déclencher les appels API adéquats liés aux transactions SQL du backend.

---

## Workflow d'Exécution

Applique la règle du cycle incrémental : mets à jour ou crée le fichier `Etapes.md` à la racine de ce nouveau dossier. **Ne code pas tout en un seul bloc.** Débute par l'installation de la charte graphique (le rouge DGI, le logo et la correction du bug de cookie/connexion). Présente-moi ton premier pas dès qu'il est prêt.
