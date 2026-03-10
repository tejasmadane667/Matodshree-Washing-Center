const express = require('express');
const router = express.Router();
const servicesController = require('../controllers/servicesController');
const { authenticate, authorizeAdmin } = require('../middleware/auth');

router.get('/', servicesController.getAllServices);
router.get('/:id', servicesController.getServiceById);
router.post('/', authenticate, authorizeAdmin, servicesController.createService);
router.put('/:id', authenticate, authorizeAdmin, servicesController.updateService);
router.delete('/:id', authenticate, authorizeAdmin, servicesController.deleteService);

module.exports = router;
