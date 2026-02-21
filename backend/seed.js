const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Vehicle = require('./models/Vehicle');
const Trip = require('./models/Trip');
const Maintenance = require('./models/Maintenance');
const Expense = require('./models/Expense');
const Driver = require('./models/Driver');

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        // Clear existing data
        await Vehicle.deleteMany({});
        await Trip.deleteMany({});
        await Maintenance.deleteMany({});
        await Expense.deleteMany({});
        await Driver.deleteMany({});

        // Seed Vehicles
        const vehicles = await Vehicle.insertMany([
            { name: 'Volvo FH16', plate: 'KA-01-2234', type: 'Heavy Truck', capacity: '25t', odometer: '42,000km', status: 'In Transit' },
            { name: 'Scania R500', plate: 'MH-12-4456', type: 'Trailer', capacity: '30t', odometer: '15,600km', status: 'In Shop' },
            { name: 'Tata Prima', plate: 'DL-04-8890', type: 'Dumper', capacity: '18t', odometer: '68,200km', status: 'Available' },
        ]);

        // Seed Drivers
        const drivers = await Driver.insertMany([
            { name: 'S. Rajesh', id: 'D-4402', status: 'On Route', score: 9.8, trips: 142, expiry: 'Dec 2027', rating: 'Verified' },
            { name: 'M. Khan', id: 'D-3912', status: 'Off Duty', score: 8.5, trips: 89, expiry: 'Jan 2026', rating: 'Verified' },
        ]);

        // Seed Trips
        await Trip.insertMany([
            { tripId: 'TRP-9921', vehicle: 'Scania R500', driver: 'M. Khan', destination: 'Mumbai', payload: '22.4t', progress: 65, status: 'In Transit' },
            { tripId: 'TRP-9923', vehicle: 'Volvo FH16', driver: 'S. Rajesh', destination: 'Delhi', payload: '15.0t', progress: 30, status: 'Departing' },
        ]);

        // Seed Maintenance
        await Maintenance.insertMany([
            { vehicle: 'Volvo FH16', type: 'Oil Change', date: 'Feb 15, 2026', cost: '$450', mechanic: 'Mark T.', status: 'Completed' },
            { vehicle: 'Scania R500', type: 'Brake Pad Replacement', date: 'Feb 10, 2026', cost: '$1,200', mechanic: 'Sam K.', status: 'In Shop' },
        ]);

        // Seed Expenses
        await Expense.insertMany([
            { date: 'Feb 21, 2026', tripId: 'TRP-9921', vehicle: 'Scania R500', fuel: '142L', cost: '$312.40', status: 'Reconciled' },
            { date: 'Feb 20, 2026', tripId: 'TRP-9923', vehicle: 'Volvo FH16', fuel: '88L', cost: '$193.60', status: 'Pending' },
        ]);

        console.log('Database Seeded Successfully');
        process.exit();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedData();
