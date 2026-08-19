const express = require('express');
const router = express.Router();
const { getPackages, getPackage } = require('../controllers/packageController');

router.get('/', getPackages);
router.get('/:id', getPackage);

module.exports = router;
