const { db, logger } = require('../db');

exports.getContribuables = (req, res) => {
    const query = 'SELECT * FROM contribuables';
    db.query(query, (err, results) => {
        if (err) {
            logger.error('Erreur récupération contribuables', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.json(results);
    });
};

exports.creerContribuable = (req, res) => {
    const { ni, nom, email } = req.body;
    const query = 'INSERT INTO contribuables (ni, nom, email) VALUES (?, ?, ?)';
    db.query(query, [ni, nom, email], (err, result) => {
        if (err) {
            logger.error('Erreur création contribuable', err);
            return res.status(500).json({ error: 'Erreur enregistrement' });
        }
        res.status(201).json({ message: 'Contribuable créé', id: result.insertId });
    });
};
