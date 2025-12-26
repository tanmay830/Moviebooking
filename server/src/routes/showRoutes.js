const router = require('express').Router();
const { addShow, getShowsByMovie, getShowById } = require('../controllers/showController');
const { verifyAdmin } = require('../middleware/authMiddleware');

router.post('/', verifyAdmin, addShow);
router.get('/movie/:movieId', getShowsByMovie);
router.get('/:id', getShowById);

module.exports = router;
