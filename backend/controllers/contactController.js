const crypto = require('crypto');
const Contact = require('../models/Contact');

// @desc    Create new contact
// @route   POST /api/contact
// @access  Public
exports.createContact = async (req, res, next) => {
  try {
    // Generate a random token
    const token = crypto.randomBytes(16).toString('hex');
    const contactData = { ...req.body, token };

    console.log('Received contact data with token:', contactData);
    const contact = await Contact.create(contactData);
    console.log('Saved contact:', contact);

    res.status(201).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    console.error('Error saving contact:', error);
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get all contacts
// @route   GET /api/contact
// @access  Private
exports.getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find();

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
