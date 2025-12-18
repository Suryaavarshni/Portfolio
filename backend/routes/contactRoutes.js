const express = require('express');
const {
  createContact,
  getContacts,
} = require('../controllers/contactController');

const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

router.route('/').post(createContact).get(protect, getContacts);

module.exports = router;
