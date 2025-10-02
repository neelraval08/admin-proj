const  jwt  = require("jsonwebtoken");
const Admin = require("../model/admin.model");
const { plainToHash, hashToplain } = require("../utils/password");


exports.store=async(req,res)=>{
   try {
     const {username,email,password,confirm_pass}=req.body;
     if(password!==confirm_pass){
         res.json("Password doesn't matched🫤");
     }
     
     const hash_pass = await plainToHash(password)
     console.log(hash_pass)

     await Admin.create({username,email,password:hash_pass})
     res.redirect('/login')
    } catch (error) {
        console.log(error)
    } 
console.log("Request",req.body)
 }
   

exports.login=async(req,res)=>{
    const{email,password}=req.body
    const checkemail= await Admin.findOne({email:email}).countDocuments().exec()
    console.log(checkemail)
    if(checkemail>0){
        const admin= await  Admin.findOne({email:email})
        const match = await hashToplain(password,admin.password)
        const token= res
        console.log("matched...👍")
        // console.log(match)
        // console.log(admin)
        if(match){
            const payload={
                id:admin._id,
                email:admin.email,
                role:admin.role
            }
            const token=jwt.sign(payload,'my_key',{expiresIn:'1h'})
            console.log(token)
            res.cookie('admin',token,{maxAge:60*60*1000})
            res.redirect('/')
        }else{
            res.json("The password is not correct!🫤")
        }

    }else{
        res.json("Sorry, Can't found email id🫤")
    }
}

