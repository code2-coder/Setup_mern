const express = require('express');
const router = express.Router();
const { getHealth } = require('../controllers/healthController');

// Mount health check endpoint
router.get('/health', getHealth);

module.exports = router;
