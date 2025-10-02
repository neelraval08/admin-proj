const {verifyUser, isEmployee, isAll, isAdmin, isManager, isAdminManager} = require("../middleware/verifyUser"); // ✅ Now it's a function
const Category = require("../model/Category.model");
const Product = require('../model/product.model');
const router = require("express").Router();

router.get("/", verifyUser, isAll,(req, res) => {
    res.render("pages/index", {
        title: "Dashboard"
    });
});
router.get('/addcategory',verifyUser,(req,res)=>{
   
    res.render('pages/addcategory',{
        title:"Add Category",
        user:req.user
    })
})

router.get('/viewcategory',verifyUser,isAdminManager,async(req,res)=>{

    const categories=await Category.find()
    res.render('pages/viewcategory',{
        title:"View Category",
        categories
    })
})

router.get('/updateCategory',verifyUser,async(req,res)=>{
    
    const {id}=req.query;
    const category=await Category.findById(id)
    console.log(category)
    res.render('pages/updateCategory',{
        title:"Update Category",
        category
    })
})



router.get('/signup',(req,res)=>{
    res.render('pages/signup',{
        title:'signup'
    })
})

router.get('/login',(req,res)=>{
    res.render('pages/login',{
        title:"login-page"
    })
})

router.get('/logout',(req,res)=>{
    res.clearCookie('admin')
    res.redirect('/login')
})

router.get('/addproduct',async(req,res)=>{
    const allcategory=await Category.find()
    res.render('pages/Addproducts',{
        title:"Add product",
        allcategory
    })
})

router.get('/viewproduct', async (req, res) => {
        const allproduct = await Product.find().populate('Category', 'Cat_name');
        res.render('pages/viewproduct', {
            title: "View Product",
            allproduct
        });

});

router.get('/updateproduct',async(req,res)=>{
    const {id}=req.query;
    const singleproduct=await Product.findById(id)
    const allcategory=await Category.find()
    res.render('pages/updateproduct',{
        title:"update product",
        singleproduct,
        allcategory,
        selectedcategory:singleproduct.Category._id
    })
})

module.exports=router