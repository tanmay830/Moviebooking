const Show = require('../models/Show');

const addShow = async (req, res) => {
    try {
        const newShow = new Show(req.body);
        const savedShow = await newShow.save();
        res.status(201).json(savedShow);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getShowsByMovie = async (req, res) => {
    try {
        const { date, theatreId } = req.query;
        const query = { movie: req.params.movieId };
        if (date) query.date = date;
        if (theatreId) query.theatre = theatreId;

        const shows = await Show.find(query).populate('theatre');
        res.status(200).json(shows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getShowById = async (req, res) => {
    try {
        const show = await Show.findById(req.params.id).populate('movie').populate('theatre');
        if (!show) return res.status(404).json({ message: 'Show not found' });
        res.status(200).json(show);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { addShow, getShowsByMovie, getShowById };
