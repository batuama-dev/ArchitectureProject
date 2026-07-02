const { db, logger } = require('../db');

exports.getRapports = (req, res) => {
    // Exemple : obtenir le total collecté par type de déclaration
    const query = `
        SELECT type_declaration, COUNT(*) as count, SUM(montant) as total_collecte
        FROM declarations d
        LEFT JOIN paiements p ON d.id = p.declaration_id
        WHERE d.statut = 'valide'
        GROUP BY type_declaration;
    `;
    
    db.query(query, (err, results) => {
        if (err) {
            logger.error('Erreur récupération rapports', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.json(results);
    });
};
