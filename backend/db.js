require('dotenv').config();
const mysql = require('mysql2');
const winston = require('winston');

// Configuration du logger (Winston)
const logger = winston.createLogger({
    level: 'info',
    format: winston.format.json(),
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: 'combined.log' })
    ]
});

// Configuration MySQL
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        logger.error('Erreur de connexion à la base de données', err);
        process.exit(1);
    }
    logger.info('Connecté à la base de données MySQL');
});

module.exports = { db, logger };
