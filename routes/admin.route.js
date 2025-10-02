const router=require('express').Router()
const adminController=require('../controller/admin.controller')

router.post('/signup',adminController.store)
router.post('/login',adminController.login)

module.exports=router;