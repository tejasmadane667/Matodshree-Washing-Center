const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { authenticate, authorizeAdmin } = require('../middleware/auth');

// Public - anyone can submit a message
router.post('/', contactController.submitMessage);

// Admin only - manage messages
router.get('/', authenticate, authorizeAdmin, contactController.getAllMessages);
router.put('/:id/read', authenticate, authorizeAdmin, contactController.markAsRead);
router.delete('/:id', authenticate, authorizeAdmin, contactController.deleteMessage);

module.exports = router;
