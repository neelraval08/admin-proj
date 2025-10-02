const path = require("path");
const Product = require("../model/product.model");
const fs=require('fs');


exports.store=async(req,res)=>{
    console.log(req.body)
    const{Category,p_name}=req.body;
    await Product.create({Category,p_name})
    res.redirect('/viewproduct')
}


exports.trash=async(req,res)=>{
    console.log(req.params)
    const {id}=req.params;
    const product=await Product.findById(id)
    console.log(product)
    await Product.findByIdAndDelete(id)
    res.redirect('/viewproduct')
   }


   
exports.update=async(req,res)=>{
    console.log(req.params.id)
    console.log(req.body)
    const {id}=req.params;
    await Product.findByIdAndUpdate(
        {
            _id:id
        },
        {
            Category:req.body.Category,
            p_name:req.body.p_name,
        }
    )
    res.redirect('/viewproduct')

}