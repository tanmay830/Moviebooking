const router = require('express').Router();
const { addTheatre, getAllTheatres } = require('../controllers/theatreController');
const { verifyAdmin } = require('../middleware/authMiddleware');

router.get('/', getAllTheatres);
router.post('/', verifyAdmin, addTheatre);

module.exports = router;
