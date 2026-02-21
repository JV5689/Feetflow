const mongoose = require('mongoose');

const maintenanceSchema = new mongoose.Schema({
    vehicle: { type: String, required: true },
    type: { type: String, required: true },
    date: { type: String, required: true },
    cost: { type: String, default: '$0' },
    mechanic: { type: String, default: 'Admin' },
    status: { type: String, enum: ['Completed', 'In Shop', 'Pending'], default: 'In Shop' },
    notes: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Maintenance', maintenanceSchema);
