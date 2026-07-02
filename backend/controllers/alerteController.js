const { db, logger } = require('../db');

exports.getAlertes = (req, res) => {
    let query = 'SELECT * FROM alertes WHERE contribuable_id = ?';
    // Simplified for now - assume contribuable_id 1 for test
    db.query(query, [1], (err, results) => {
        if (err) {
            logger.error('Erreur récupération alertes', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.json(results);
    });
};
