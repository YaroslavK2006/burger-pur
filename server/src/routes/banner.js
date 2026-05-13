const Router = require('express').Router;
const bannerController = require('../controllers/bannerController');
const router = new Router();
const checkRole = require('../middleware/authMiddleware')

router.get('/', bannerController.get)
router.put('/:id',checkRole(1), bannerController.update);

module.exports = router