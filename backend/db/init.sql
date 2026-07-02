-- Création de la base de données
CREATE DATABASE IF NOT EXISTS dgi_db2;
USE dgi_db;

-- Table des contribuables
CREATE TABLE IF NOT EXISTS contribuables (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ni VARCHAR(20) NOT NULL UNIQUE, -- Numéro d'Impôt
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL
);

-- Index sur le Numéro d'Impôt pour optimiser les recherches
CREATE INDEX idx_ni ON contribuables(ni);

-- Table des déclarations
CREATE TABLE IF NOT EXISTS declarations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    contribuable_id INT NOT NULL,
    type_declaration VARCHAR(50) NOT NULL,
    annee YEAR NOT NULL,
    statut VARCHAR(20) NOT NULL, -- ex: 'en_attente', 'valide', 'rejete'
    FOREIGN KEY (contribuable_id) REFERENCES contribuables(id)
);

-- Index pour optimiser les requêtes fréquentes
CREATE INDEX idx_declaration_annee ON declarations(annee);
CREATE INDEX idx_declaration_statut ON declarations(statut);

-- Table des paiements
CREATE TABLE IF NOT EXISTS paiements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    declaration_id INT NOT NULL,
    montant DECIMAL(10, 2) NOT NULL,
    date_paiement TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reference_transaction VARCHAR(100) NOT NULL UNIQUE,
    FOREIGN KEY (declaration_id) REFERENCES declarations(id)
);

-- Table des bilans
CREATE TABLE IF NOT EXISTS bilans (
    id INT AUTO_INCREMENT PRIMARY KEY,
    contribuable_id INT NOT NULL,
    annee YEAR NOT NULL,
    chemin_fichier VARCHAR(255) NOT NULL,
    date_depot TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (contribuable_id) REFERENCES contribuables(id)
);

-- Table des inspections
CREATE TABLE IF NOT EXISTS inspections (
    id INT AUTO_INCREMENT PRIMARY KEY,
    contribuable_id INT NOT NULL,
    date_inspection DATE NOT NULL,
    statut VARCHAR(20) NOT NULL, -- ex: 'planifiee', 'en_attente', 'terminee'
    rapport TEXT,
    FOREIGN KEY (contribuable_id) REFERENCES contribuables(id)
);

-- Table des utilisateurs (Agents et Admins)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ni VARCHAR(20) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL
);

-- Table des alertes
CREATE TABLE IF NOT EXISTS alertes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    contribuable_id INT NOT NULL,
    message TEXT NOT NULL,
    date_alerte TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    vue BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (contribuable_id) REFERENCES contribuables(id)
);

-- Table de documentation
CREATE TABLE IF NOT EXISTS documentation (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(255) NOT NULL,
    contenu TEXT NOT NULL
);
