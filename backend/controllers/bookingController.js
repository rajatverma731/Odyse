const Booking = require('../models/Booking');

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res, next) => {
    try {
        const {
            destination, travelDate, returnDate, travelers,
            accommodation, roomType, rooms, fullName, email,
            phone, specialRequests, totalAmount
        } = req.body;

        if (!destination || !travelDate || !travelers || !accommodation || !roomType || !fullName || !email || !phone) {
            return res.status(400).json({ success: false, message: 'Please fill in all required fields' });
        }

        const booking = await Booking.create({
            user: req.user._id,
            destination,
            travelDate,
            returnDate,
            travelers,
            accommodation,
            roomType,
            rooms: rooms || 1,
            fullName,
            email,
            phone,
            specialRequests: specialRequests || '',
            totalAmount: totalAmount || 0,
            status: 'pending'
        });

        res.status(201).json({
            success: true,
            message: 'Booking created successfully! We will confirm shortly.',
            booking
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get my bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
const getMyBookings = async (req, res, next) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: bookings.length, bookings });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.id).populate('user', 'name email');
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }
        // Only owner or admin can view
        if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Not authorized to view this booking' });
        }
        res.status(200).json({ success: true, booking });
    } catch (error) {
        next(error);
    }
};

// @desc    Cancel a booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }
        if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Not authorized to cancel this booking' });
        }
        if (booking.status === 'cancelled') {
            return res.status(400).json({ success: false, message: 'Booking is already cancelled' });
        }
        if (booking.status === 'completed') {
            return res.status(400).json({ success: false, message: 'Cannot cancel a completed booking' });
        }
        booking.status = 'cancelled';
        await booking.save();
        res.status(200).json({ success: true, message: 'Booking cancelled successfully', booking });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all bookings (admin)
// @route   GET /api/admin/bookings
// @access  Admin
const getAllBookings = async (req, res, next) => {
    try {
        const bookings = await Booking.find({}).populate('user', 'name email').sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: bookings.length, bookings });
    } catch (error) {
        next(error);
    }
};

// @desc    Update booking status (admin)
// @route   PUT /api/admin/bookings/:id/status
// @access  Admin
const updateBookingStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const booking = await Booking.findById(req.params.id);
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }
        booking.status = status;
        await booking.save();
        res.status(200).json({ success: true, message: 'Booking status updated', booking });
    } catch (error) {
        next(error);
    }
};

module.exports = { createBooking, getMyBookings, getBookingById, cancelBooking, getAllBookings, updateBookingStatus };
