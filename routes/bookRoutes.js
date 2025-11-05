const router = require('express').Router();
const ctrl = require('../controllers/bookController');

router.get('/', ctrl.listBooks);
router.post('/', ctrl.createBook);

module.exports = router;
