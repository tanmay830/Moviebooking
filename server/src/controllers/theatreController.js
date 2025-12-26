const Theatre = require('../models/Theatre');

const addTheatre = async (req, res) => {
    try {
        const newTheatre = new Theatre(req.body);
        const savedTheatre = await newTheatre.save();
        res.status(201).json(savedTheatre);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getAllTheatres = async (req, res) => {
    try {
        const theatres = await Theatre.find();
        res.status(200).json(theatres);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { addTheatre, getAllTheatres };
