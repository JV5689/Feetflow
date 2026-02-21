const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema({
    name: { type: String, required: true },
    id: { type: String, required: true, unique: true },
    status: { type: String, enum: ['On Route', 'Off Duty', 'In Training'], default: 'Off Duty' },
    score: { type: Number, default: 0 },
    trips: { type: Number, default: 0 },
    expiry: { type: String, required: true },
    rating: { type: String, enum: ['Verified', 'Suspended'], default: 'Verified' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Driver', driverSchema);
