const User = require('../models/User');
const Booking = require('../models/Booking');
const Package = require('../models/Package');
const Location = require('../models/Location');

// @desc    Get dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getDashboardStats = async (req, res, next) => {
    try {
        const totalUsers = await User.countDocuments();
        
        const allBookings = await Booking.find({});
        const totalBookings = allBookings.length;
        
        const pendingBookings = allBookings.filter(b => b.status === 'pending').length;
        const confirmedBookings = allBookings.filter(b => b.status === 'confirmed').length;
        const cancelledBookings = allBookings.filter(b => b.status === 'cancelled').length;
        const completedBookings = allBookings.filter(b => b.status === 'completed').length;
        
        const totalPackages = await Package.countDocuments();
        const totalLocations = await Location.countDocuments();

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                totalBookings,
                pendingBookings,
                confirmedBookings,
                cancelledBookings,
                completedBookings,
                totalPackages,
                totalLocations
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { getDashboardStats };
