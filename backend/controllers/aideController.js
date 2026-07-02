const { db, logger } = require('../db');

exports.getDocumentation = (req, res) => {
    const query = 'SELECT * FROM documentation';
    db.query(query, (err, results) => {
        if (err) {
            logger.error('Erreur récupération documentation', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.json(results);
    });
};
