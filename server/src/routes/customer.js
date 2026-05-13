const Router = require('express').Router;
const customerController = require('../controllers/customerController');
const guestMiddleware = require('../middleware/guestMiddleware');
const router = new Router();
const checkRole = require('../middleware/authMiddleware');


router.use(guestMiddleware);

router.get('/', customerController.getCurrent);
router.get('/:id', customerController.getById);
router.post('/', customerController.create); 
router.patch('/:id', customerController.update); 
router.delete('/:id', checkRole(1), customerController.delete); 

module.exports = router;
