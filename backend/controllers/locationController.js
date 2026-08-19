const Location = require('../models/Location');

// @desc    Get all locations
// @route   GET /api/locations
// @access  Public
const getLocations = async (req, res, next) => {
    try {
        const locations = await Location.find({});
        res.status(200).json({ success: true, count: locations.length, data: locations });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single location
// @route   GET /api/locations/:id
// @access  Public
const getLocation = async (req, res, next) => {
    try {
        const location = await Location.findById(req.params.id);
        if (!location) {
            return res.status(404).json({ success: false, message: 'Location not found' });
        }
        res.status(200).json({ success: true, data: location });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new location
// @route   POST /api/admin/locations
// @access  Private/Admin
const createLocation = async (req, res, next) => {
    try {
        const location = await Location.create(req.body);
        res.status(201).json({ success: true, data: location });
    } catch (error) {
        next(error);
    }
};

// @desc    Update location
// @route   PUT /api/admin/locations/:id
// @access  Private/Admin
const updateLocation = async (req, res, next) => {
    try {
        let location = await Location.findById(req.params.id);
        if (!location) {
            return res.status(404).json({ success: false, message: 'Location not found' });
        }
        location = await Location.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        res.status(200).json({ success: true, data: location });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete location
// @route   DELETE /api/admin/locations/:id
// @access  Private/Admin
const deleteLocation = async (req, res, next) => {
    try {
        const location = await Location.findById(req.params.id);
        if (!location) {
            return res.status(404).json({ success: false, message: 'Location not found' });
        }
        await Location.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: 'Location removed' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getLocations, getLocation, createLocation, updateLocation, deleteLocation };
