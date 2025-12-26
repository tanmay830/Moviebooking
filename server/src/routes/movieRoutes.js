const router = require('express').Router();
const { addMovie, getAllMovies, getMovieById } = require('../controllers/movieController');
const { verifyAdmin } = require('../middleware/authMiddleware');

// Public Routes
router.get('/', getAllMovies);
router.get('/:id', getMovieById);

// Admin Routes
router.post('/', verifyAdmin, addMovie);

module.exports = router;
