const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
    name: { type: String, required: true },
    plate: { type: String, required: true, unique: true },
    type: { type: String, default: 'General Cargo' },
    capacity: { type: String, default: '10t' },
    odometer: { type: String, default: '0km' },
    status: { type: String, enum: ['Available', 'In Transit', 'In Shop'], default: 'Available' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Vehicle', vehicleSchema);
