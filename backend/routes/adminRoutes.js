const express = require('express');
const router = express.Router();
const { getAllUsers } = require('../controllers/userController');
const { getAllBookings, updateBookingStatus } = require('../controllers/bookingController');
const { createPackage, updatePackage, deletePackage } = require('../controllers/packageController');
const { createLocation, updateLocation, deleteLocation } = require('../controllers/locationController');
const { getDashboardStats } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

// All routes here are protected and admin only
router.use(protect, adminOnly);

router.get('/dashboard', getDashboardStats);

router.get('/users', getAllUsers);
router.get('/bookings', getAllBookings);
router.put('/bookings/:id/status', updateBookingStatus);

router.post('/packages', createPackage);
router.put('/packages/:id', updatePackage);
router.delete('/packages/:id', deletePackage);

router.post('/locations', createLocation);
router.put('/locations/:id', updateLocation);
router.delete('/locations/:id', deleteLocation);

module.exports = router;
