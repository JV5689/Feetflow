const Maintenance = require('../models/Maintenance');

exports.getMaintenanceLogs = async (req, res) => {
    try {
        const logs = await Maintenance.find().sort({ createdAt: -1 });
        res.status(200).json(logs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addMaintenanceLog = async (req, res) => {
    try {
        const newLog = new Maintenance(req.body);
        await newLog.save();
        res.status(201).json(newLog);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
