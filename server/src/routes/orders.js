const Router = require('express').Router;
const orderController = require('../controllers/orderController');
const router = new Router();
const checkRole = require('../middleware/authMiddleware')

router.get('/', checkRole(1), orderController.getAll); 
router.get('/user', checkRole(2), orderController.get); 
router.put('/:id', checkRole(1), orderController.update); 

router.post('/',orderController.createOrder);

module.exports = router;