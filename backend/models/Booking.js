const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    destination: { type: String, required: [true, 'Destination is required'] },
    travelDate: { type: Date, required: [true, 'Travel date is required'] },
    returnDate: { type: Date },
    travelers: { type: Number, required: [true, 'Number of travelers is required'], min: 1 },
    accommodation: { type: String, enum: ['Hotel', 'Self-Catered', 'Hostel', 'Guesthouse'], required: true },
    roomType: { type: String, enum: ['Single', 'Double', 'Triple', 'Quad'], required: true },
    rooms: { type: Number, default: 1, min: 1 },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    specialRequests: { type: String, default: '' },
    totalAmount: { type: Number, default: 0 },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled', 'completed'],
        default: 'pending'
    }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
