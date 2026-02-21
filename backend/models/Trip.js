const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
    tripId: { type: String, required: true, unique: true },
    vehicle: { type: String, required: true },
    driver: { type: String, required: true },
    destination: { type: String, required: true },
    payload: { type: String, required: true },
    status: { type: String, enum: ['Departing', 'In Transit', 'Delayed', 'Completed'], default: 'Departing' },
    progress: { type: Number, default: 0 },
    eta: { type: String, default: 'Calculated...' },
    startTime: { type: Date, default: Date.now },
    completedAt: { type: Date }
});

module.exports = mongoose.model('Trip', tripSchema);
