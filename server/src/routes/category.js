const Router = require('express').Router;
const categoryController = require('../controllers/categoryController');
const router = new Router();
const checkRole = require('../middleware/authMiddleware')

router.get('/', categoryController.get)
router.post('/',checkRole(1), categoryController.create);
router.put('/:id',checkRole(1), categoryController.update);
router.delete('/:id',checkRole(1), categoryController.delete);



module.exports = router