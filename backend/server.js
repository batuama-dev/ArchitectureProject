require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { db, logger } = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

const declarationRoutes = require('./routes/declaration');
app.use('/api/declarations', declarationRoutes);

const contribuableRoutes = require('./routes/contribuable');
app.use('/api/contribuables', contribuableRoutes);

const paiementRoutes = require('./routes/paiement');
app.use('/api/paiements', paiementRoutes);

const bilanRoutes = require('./routes/bilan');
app.use('/api/bilans', bilanRoutes);

const inspectionRoutes = require('./routes/inspection');
app.use('/api/inspections', inspectionRoutes);

const rapportRoutes = require('./routes/rapport');
app.use('/api/rapports', rapportRoutes);

const agentRoutes = require('./routes/agent');
app.use('/api/agents', agentRoutes);

const alerteRoutes = require('./routes/alerte');
app.use('/api/alertes', alerteRoutes);

const aideRoutes = require('./routes/aide');
app.use('/api/aide', aideRoutes);

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    logger.info(`Serveur en écoute sur le port ${PORT}`);
});
