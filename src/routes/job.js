const router = require('express').Router();
const authMiddleware = require('../middleware/auth');
const {
  getAll, getOne, create, update, remove, stats
} = require('../controllers/jobController');

router.use(authMiddleware);

router.get('/stats', stats);
router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;