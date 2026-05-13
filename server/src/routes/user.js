const Router = require('express')
const router = new Router()
const userController = require('../controllers/userController')
const checkRole = require('../middleware/authMiddleware')


router.get('/user', checkRole(2), userController.getUserID)
router.delete('/', checkRole(2), userController.delete)
router.put('/', checkRole(2), userController.update)

router.get('/check', checkRole([1, 2]), userController.checkUser)

router.post('/registration', userController.registration)
router.post('/login', userController.login)

module.exports = router