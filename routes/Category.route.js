const { Store, trash, update } = require('../controller/Category.controller')

const router=require('express').Router()


router.post('/',Store)
router.get('/:id',trash)
router.post('/:id',update)
module.exports=router