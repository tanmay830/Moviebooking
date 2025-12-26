const Booking = require('../models/Booking');
const Show = require('../models/Show');

const createBooking = async (req, res) => {
    const { showId, seats, totalAmount, paymentId, paymentMethod } = req.body;
    const userId = req.user.id;

    try {
        // 1. Check seat availability and update atomically
        // Using $nin to ensure none of the requested seats are already booked
        const updatedShow = await Show.findOneAndUpdate(
            { _id: showId, bookedSeats: { $nin: seats } },
            { $push: { bookedSeats: { $each: seats } } },
            { new: true }
        );

        if (!updatedShow) {
            return res.status(400).json({ message: 'One or more selected seats are already booked' });
        }

        // 2. Create Booking
        const newBooking = await Booking.create({
            user: userId,
            show: showId,
            seats,
            totalAmount,
            paymentId,
            paymentMethod: paymentMethod || 'Mock',
            status: 'Confirmed' // Assuming mock payment success
        });

        res.status(201).json({ message: 'Booking confirmed', booking: newBooking });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getBookingsByUser = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id })
            .populate({
                path: 'show',
                populate: { path: 'movie theatre' }
            });
        res.status(200).json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { createBooking, getBookingsByUser };
