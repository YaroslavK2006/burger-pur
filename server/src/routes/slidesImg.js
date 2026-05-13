const Router = require('express').Router;
const slideController = require('../controllers/slideController');
const router = new Router();
const checkRole = require('../middleware/authMiddleware')

router.get('/', slideController.get)
router.post('/',checkRole(1), slideController.create);
router.put('/:id',checkRole(1), slideController.update);
router.delete('/:id',checkRole(1), slideController.delete);



module.exports = router