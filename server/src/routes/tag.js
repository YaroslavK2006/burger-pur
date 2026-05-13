const Router = require('express').Router;
const tagController = require('../controllers/tagController');
const router = new Router();
const checkRole = require('../middleware/authMiddleware')

router.get('/',checkRole(1), tagController.get)
router.post('/',checkRole(1), tagController.create);
router.put('/:id',checkRole(1), tagController.update);
router.delete('/:id',checkRole(1), tagController.delete);



module.exports = router