const productController=require('../controller/product.controller')


const router=require('express').Router();

router.post('/', productController.store)
router.get('/:id', productController.trash)
router.post('/:id', productController.update)



module.exports=router