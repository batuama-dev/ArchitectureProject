const { db, logger } = require('../db');

exports.getAgents = (req, res) => {
    const query = 'SELECT id, ni, role FROM users WHERE role IN ("inspecteur", "admin")';
    db.query(query, (err, results) => {
        if (err) {
            logger.error('Erreur récupération agents', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.json(results);
    });
};

exports.creerAgent = (req, res) => {
    const { ni, password, role } = req.body;
    // Note: Dans un vrai système, il faut hasher le mot de passe avant insertion
    const query = 'INSERT INTO users (ni, password, role) VALUES (?, ?, ?)';
    db.query(query, [ni, password, role], (err, result) => {
        if (err) {
            logger.error('Erreur création agent', err);
            return res.status(500).json({ error: 'Erreur enregistrement' });
        }
        res.status(201).json({ message: 'Agent créé', id: result.insertId });
    });
};
