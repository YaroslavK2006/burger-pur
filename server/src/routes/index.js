const Router = require('express')
const router = new Router()

const user = require('./user')
const tag = require('./tag')
const category = require('./category')
const slidesImg = require('./slidesImg')
const ingredients = require('./ingredients')
const dishes = require('./dishes')
const orders = require('./orders')
const banner = require('./banner')





router.use('/user', user)
router.use('/tag', tag)
router.use('/category', category)
router.use('/slidesImg', slidesImg)
router.use('/ingredient', ingredients)
router.use('/deshes', dishes)
router.use('/orders', orders)
router.use('/banner', banner)



module.exports = router