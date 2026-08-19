const Package = require('../models/Package');

// @desc    Get all packages
// @route   GET /api/packages
// @access  Public
const getPackages = async (req, res, next) => {
    try {
        const packages = await Package.find({});
        res.status(200).json({ success: true, count: packages.length, data: packages });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single package
// @route   GET /api/packages/:id
// @access  Public
const getPackage = async (req, res, next) => {
    try {
        const pkg = await Package.findById(req.params.id);
        if (!pkg) {
            return res.status(404).json({ success: false, message: 'Package not found' });
        }
        res.status(200).json({ success: true, data: pkg });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new package
// @route   POST /api/admin/packages
// @access  Private/Admin
const createPackage = async (req, res, next) => {
    try {
        const pkg = await Package.create(req.body);
        res.status(201).json({ success: true, data: pkg });
    } catch (error) {
        next(error);
    }
};

// @desc    Update package
// @route   PUT /api/admin/packages/:id
// @access  Private/Admin
const updatePackage = async (req, res, next) => {
    try {
        let pkg = await Package.findById(req.params.id);
        if (!pkg) {
            return res.status(404).json({ success: false, message: 'Package not found' });
        }
        pkg = await Package.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        res.status(200).json({ success: true, data: pkg });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete package
// @route   DELETE /api/admin/packages/:id
// @access  Private/Admin
const deletePackage = async (req, res, next) => {
    try {
        const pkg = await Package.findById(req.params.id);
        if (!pkg) {
            return res.status(404).json({ success: false, message: 'Package not found' });
        }
        await Package.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: 'Package removed' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getPackages, getPackage, createPackage, updatePackage, deletePackage };
