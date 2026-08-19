const User = require('../models/User');

// @desc    Get current user profile
// @route   GET /api/users/me
// @access  Private
const getUserProfile = async (req, res) => {
    res.status(200).json({
        success: true,
        user: {
            _id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            phone: req.user.phone,
            role: req.user.role,
            createdAt: req.user.createdAt
        }
    });
};

// @desc    Update current user profile
// @route   PUT /api/users/me
// @access  Private
const updateUserProfile = async (req, res, next) => {
    try {
        const { name, phone } = req.body;
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        if (name) user.name = name;
        if (phone) user.phone = phone;

        const updated = await user.save();

        res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            user: {
                _id: updated._id,
                name: updated.name,
                email: updated.email,
                phone: updated.phone,
                role: updated.role
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete current user
// @route   DELETE /api/users/me
// @access  Private
const deleteUserAccount = async (req, res, next) => {
    try {
        await User.findByIdAndDelete(req.user._id);
        res.status(200).json({ success: true, message: 'Account deleted successfully' });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all users (admin only)
// @route   GET /api/admin/users
// @access  Admin
const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find({}).select('-password');
        res.status(200).json({ success: true, count: users.length, users });
    } catch (error) {
        next(error);
    }
};

module.exports = { getUserProfile, updateUserProfile, deleteUserAccount, getAllUsers };
