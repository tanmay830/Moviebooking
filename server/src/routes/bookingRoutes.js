const router = require('express').Router();
const { createBooking, getBookingsByUser } = require('../controllers/bookingController');
const { verifyToken } = require('../middleware/authMiddleware');

router.post('/', verifyToken, createBooking);
router.get('/', verifyToken, getBookingsByUser);

module.exports = router;
