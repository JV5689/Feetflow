const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
    date: { type: String, required: true },
    tripId: { type: String, required: true },
    vehicle: { type: String, required: true },
    fuel: { type: String, required: true },
    cost: { type: String, required: true },
    status: { type: String, enum: ['Reconciled', 'Pending'], default: 'Pending' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Expense', expenseSchema);
