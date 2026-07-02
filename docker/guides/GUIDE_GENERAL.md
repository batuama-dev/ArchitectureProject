# Guide Général de Dockerisation (DGI RDC)

Ce guide explique comment déployer l'application en utilisant Docker et Docker Compose.

## Structure des fichiers

- `docker-compose.yml` : Orchestrateur des services.
- `backend/Dockerfile` : Configuration de l'image Node.js pour le backend.
- `frontend/Dockerfile` : Configuration de l'image Node.js pour le frontend Next.js.
- `docker/guides/` : Documentation détaillée.

## Prérequis

- Docker installé sur la machine hôte.
- Docker Compose installé.

## Lancement de l'infrastructure

Pour lancer toute l'infrastructure (DB, Backend, Frontend), exécutez la commande suivante à la racine du projet :

```bash
docker compose up --build
```

Cela va :

1. Construire les images backend et frontend.
2. Démarrer le service MySQL.
3. Attendre que la base de données soit prête.
4. Lancer le backend et le frontend.
