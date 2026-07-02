const { db, logger } = require('../db');

exports.getBilans = (req, res) => {
    let query = 'SELECT * FROM bilans';
    let queryParams = [];

    if (req.user.role === 'contribuable') {
        query = `
            SELECT b.* FROM bilans b
            JOIN contribuables c ON b.contribuable_id = c.id
            WHERE c.ni = ?
        `;
        queryParams = [req.user.ni];
    }

    db.query(query, queryParams, (err, results) => {
        if (err) {
            logger.error('Erreur récupération bilans', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.json(results);
    });
};

exports.deposerBilan = (req, res) => {
    const { contribuable_id, annee, chemin_fichier } = req.body;
    const query = 'INSERT INTO bilans (contribuable_id, annee, chemin_fichier) VALUES (?, ?, ?)';
    db.query(query, [contribuable_id, annee, chemin_fichier], (err, result) => {
        if (err) {
            logger.error('Erreur dépôt bilan', err);
            return res.status(500).json({ error: 'Erreur enregistrement' });
        }
        res.status(201).json({ message: 'Bilan déposé', id: result.insertId });
    });
};
