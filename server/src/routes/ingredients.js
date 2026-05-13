const Router = require('express').Router;
const ingredientsController = require('../controllers/ingredientsController');
const router = new Router();
const checkRole = require('../middleware/authMiddleware')

router.get('/',checkRole(1), ingredientsController.get)
router.post('/',checkRole(1), ingredientsController.create);
router.put('/:id',checkRole(1), ingredientsController.update);
router.delete('/:id',checkRole(1), ingredientsController.delete);



module.exports = router