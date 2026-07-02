const EventEmitter = require('events');
const fileEmitter = new EventEmitter();

fileEmitter.on('processFile', (file) => {
    // Simulation de traitement asynchrone
    setTimeout(() => {
        console.log(`Fichier traité: ${file.originalname}`);
    }, 2000);
});

module.exports = fileEmitter;
