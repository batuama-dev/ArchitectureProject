const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { db } = require('../db');

router.post('/login', (req, res) => {
    const { ni, password } = req.body;
    
    // Simulation simple de vérification (dans un vrai projet, utilisez bcrypt)
    const query = 'SELECT * FROM users WHERE ni = ? AND password = ?';
    db.query(query, [ni, password], (err, results) => {
        if (err || results.length === 0) {
            return res.status(401).json({ error: 'Identifiants invalides' });
        }
        
        const user = results[0];
        const token = jwt.sign({ ni: user.ni, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, role: user.role });
    });
});

module.exports = router;
