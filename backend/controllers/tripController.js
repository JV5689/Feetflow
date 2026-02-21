const Trip = require('../models/Trip');

exports.getTrips = async (req, res) => {
    try {
        const trips = await Trip.find().sort({ startTime: -1 });
        res.status(200).json(trips);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addTrip = async (req, res) => {
    try {
        const newTrip = new Trip(req.body);
        await newTrip.save();
        res.status(201).json(newTrip);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
