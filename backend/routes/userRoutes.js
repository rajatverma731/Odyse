const express = require('express');
const router = express.Router();
const { getUserProfile, updateUserProfile, deleteUserAccount } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/me', protect, getUserProfile);
router.put('/me', protect, updateUserProfile);
router.delete('/me', protect, deleteUserAccount);

module.exports = router;
