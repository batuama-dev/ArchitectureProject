const { db, logger } = require('../db');

exports.getPaiements = (req, res) => {
    let query = 'SELECT * FROM paiements';
    let queryParams = [];

    // Si l'utilisateur est un contribuable, filtrer par ses déclarations
    if (req.user.role === 'contribuable') {
        query = `
            SELECT p.* FROM paiements p
            JOIN declarations d ON p.declaration_id = d.id
            JOIN contribuables c ON d.contribuable_id = c.id
            WHERE c.ni = ?
        `;
        queryParams = [req.user.ni];
    }

    db.query(query, queryParams, (err, results) => {
        if (err) {
            logger.error('Erreur récupération paiements', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.json(results);
    });
};

exports.creerPaiement = (req, res) => {
    const { declaration_id, montant, reference_transaction } = req.body;
    const query = 'INSERT INTO paiements (declaration_id, montant, reference_transaction) VALUES (?, ?, ?)';
    db.query(query, [declaration_id, montant, reference_transaction], (err, result) => {
        if (err) {
            logger.error('Erreur enregistrement paiement', err);
            return res.status(500).json({ error: 'Erreur enregistrement' });
        }
        res.status(201).json({ message: 'Paiement enregistré', id: result.insertId });
    });
};
