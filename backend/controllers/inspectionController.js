const { db, logger } = require('../db');

exports.getInspections = (req, res) => {
    const query = 'SELECT * FROM inspections';
    db.query(query, (err, results) => {
        if (err) {
            logger.error('Erreur récupération inspections', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.json(results);
    });
};

exports.creerInspection = (req, res) => {
    const { contribuable_id, date_inspection, statut } = req.body;
    const query = 'INSERT INTO inspections (contribuable_id, date_inspection, statut) VALUES (?, ?, ?)';
    db.query(query, [contribuable_id, date_inspection, statut], (err, result) => {
        if (err) {
            logger.error('Erreur planification inspection', err);
            return res.status(500).json({ error: 'Erreur enregistrement' });
        }
        res.status(201).json({ message: 'Inspection planifiée', id: result.insertId });
    });
};
