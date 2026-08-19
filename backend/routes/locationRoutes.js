const express = require('express');
const router = express.Router();
const { getLocations, getLocation } = require('../controllers/locationController');

router.get('/', getLocations);
router.get('/:id', getLocation);

module.exports = router;
