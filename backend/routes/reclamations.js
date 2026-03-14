const express = require('express');
const router = express.Router();
const reclamationController = require('../controllers/reclamationController');

router.get('/', reclamationController.getAllReclamations);

router.post('/', reclamationController.createReclamation);

router.get('/user/:userId', reclamationController.getUserReclamations);

router.put('/:id', reclamationController.updateReclamation);

router.delete('/:id', reclamationController.deleteReclamation);

router.get('/:id', reclamationController.getReclamationById);

router.put('/:id', reclamationController.updateUserReclamation);

module.exports = router;