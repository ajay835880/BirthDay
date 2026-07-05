const express = require('express');
const router = express.Router();
const upload = require('../config/multer');
const BirthdayController = require('../controllers/birthdayController');

/**
 * Birthday Surprise Routes
 */

// Create new birthday surprise
router.post(
  '/create',
  upload.single('photo'),
  BirthdayController.create
);

// Get birthday surprise by slug
router.get('/:slug', BirthdayController.getBySlug);

// Update birthday surprise by ID
router.put(
  '/:id',
  upload.single('photo'),
  BirthdayController.update
);

// Delete birthday surprise by ID
router.delete('/:id', BirthdayController.delete);

module.exports = router;
