const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// Historique des commandes d'exemple (seed) du compte connecté.
// GET /api/orders  (Authorization: Bearer <token>)
router.get('/', orderController.getMyOrders);

module.exports = router;
