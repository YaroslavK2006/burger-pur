const Router = require('express').Router;
const dishesController = require('../controllers/dishesController');
const router = new Router();
const checkRole = require('../middleware/authMiddleware')

router.get('/', dishesController.get)
router.get('/:id', dishesController.getById)
router.post('/',checkRole(1), dishesController.create);
router.put('/:id',checkRole(1), dishesController.update);
router.delete('/:id',checkRole(1), dishesController.delete);



module.exports = router