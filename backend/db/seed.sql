USE dgi_db2;

-- Insertion des utilisateurs de test
-- Mot de passe par défaut : 'password123'
INSERT INTO contribuables (ni, nom, email) VALUES 
('NI001', 'Isra batuama', 'batuama@exemple.com'),
('NI002', 'Edouard mokemo', 'mokemo@exemple.com');

-- Note : Pour une vraie gestion, il faudrait une table 'users' avec un champ 'password' hashé.
-- Dans le cadre de cet examen, nous simulons cette table pour l'authentification.
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ni VARCHAR(20) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, -- Hashé en réalité
    role VARCHAR(20) NOT NULL
);

INSERT INTO users (ni, password, role) VALUES 
('NI001', 'password123', 'contribuable'),
('DGI001', 'password123', 'inspecteur'),
('ADMIN001', 'password123', 'admin');
