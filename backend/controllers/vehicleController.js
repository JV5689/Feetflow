const Vehicle = require('../models/Vehicle');

// Get all vehicles
exports.getVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find().sort({ createdAt: -1 });
        res.status(200).json(vehicles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add new vehicle
exports.addVehicle = async (req, res) => {
    const { name, plate, type, capacity, odometer } = req.body;
    try {
        const newVehicle = new Vehicle({ name, plate, type, capacity, odometer });
        await newVehicle.save();
        res.status(201).json(newVehicle);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete vehicle
exports.deleteVehicle = async (req, res) => {
    try {
        await Vehicle.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Vehicle deleted successfully' });
    } catch (error) {
        res.status(404).json({ message: 'Vehicle not found' });
    }
};
