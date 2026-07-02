const { db, logger } = require('../db');
const fileEmitter = require('../utils/fileProcessor');

exports.creerDeclaration = (req, res) => {
    const startTime = Date.now();
    const { contribuable_id, type_declaration, annee } = req.body;

    db.beginTransaction((err) => {
        if (err) {
            logger.error('Erreur début transaction', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }

        const query = 'INSERT INTO declarations (contribuable_id, type_declaration, annee, statut) VALUES (?, ?, ?, ?)';
        db.query(query, [contribuable_id, type_declaration, annee, 'en_attente'], (err, result) => {
            if (err) {
                return db.rollback(() => {
                    logger.error('Erreur insertion déclaration', err);
                    res.status(500).json({ error: 'Erreur enregistrement' });
                });
            }

            db.commit((err) => {
                if (err) {
                    return db.rollback(() => {
                        logger.error('Erreur commit transaction', err);
                        res.status(500).json({ error: 'Erreur validation' });
                    });
                }
                
                const duration = Date.now() - startTime;
                // SLO: Temps de réponse < 200ms
                logger.info('Déclaration enregistrée avec succès', { duration, slo_target: 200 });
                
                res.status(201).json({ message: 'Déclaration enregistrée', id: result.insertId });
            });
        });
    });
};

exports.uploaderDocument = (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'Aucun fichier' });

    // Émettre l'événement pour traitement asynchrone
    fileEmitter.emit('processFile', req.file);

    // Réponse immédiate
    logger.info('Fichier reçu, traitement asynchrone démarré', { filename: req.file.originalname });
    res.status(202).json({ message: 'Fichier reçu, traitement en cours' });
};

exports.getStats = (req, res) => {
    const query = `
        SELECT 
            COUNT(*) as total,
            SUM(CASE WHEN statut = 'en_attente' THEN 1 ELSE 0 END) as en_attente,
            SUM(CASE WHEN statut = 'valide' THEN 1 ELSE 0 END) as valide,
            SUM(CASE WHEN statut = 'rejete' THEN 1 ELSE 0 END) as rejete
        FROM declarations;
    `;
    
    db.query(query, (err, results) => {
        if (err) {
            logger.error('Erreur récupération statistiques', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.json(results[0]);
    });
};

exports.getDeclarations = (req, res) => {
    let query = 'SELECT * FROM declarations';
    let queryParams = [];

    // Si l'utilisateur est un contribuable, filtrer par son NI
    if (req.user.role === 'contribuable') {
        query = `
            SELECT d.* FROM declarations d
            JOIN contribuables c ON d.contribuable_id = c.id
            WHERE c.ni = ?
        `;
        queryParams = [req.user.ni];
    }

    db.query(query, queryParams, (err, results) => {
        if (err) {
            logger.error('Erreur récupération déclarations', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.json(results);
    });
};
