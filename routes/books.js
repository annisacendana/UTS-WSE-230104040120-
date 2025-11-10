const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/booksController');
const validateBook = require('../middlewares/validateBook');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', validateBook, ctrl.create);
router.put('/:id', validateBook, ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
