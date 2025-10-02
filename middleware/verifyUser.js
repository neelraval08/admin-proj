const jwt = require('jsonwebtoken')
exports.verifyUser = (req, res, next) => {
    const token = req.cookies.admin

    console.log(token)
    if (!token) {
        res.redirect('/login')
    }

    const verifyTokens = jwt.verify(token, 'my_key')

    console.log(verifyTokens)
    if(!verifyTokens){
        res.redirect('/login')
    }

    //authorization
    req.user=verifyTokens
    next();
}

exports.isAll=(req,res,next)=>{
    console.log(req.user)
    const{role}=req.user;
    if(role==="employee"||role==="admin"||role==="manager"){
        next()
    }else{
        res.redirect('/login')
    }
}

exports.isEmployee=(req,res,next)=>{
    console.log(req.user)
    const{role}=req.user;
    if(role==="employee"){
        next()
    }else{
        res.redirect('/login')
    }
}


exports.isAdmin=(req,res,next)=>{
    console.log(req.user)
    const{role}=req.user;
    if(role==="admin"){
        next()
    }else{
        res.redirect('/login')
    }
}

exports.isManager=(req,res,next)=>{
    console.log(req.user)
    const{role}=req.user;
    if(role==="manager"){
        next()
    }else{
        res.redirect('/login')
    }
}

exports.isAdminManager=(req,res,next)=>{
    console.log(req.user)
    const{role}=req.user;
    if(role==="admin"||role==="manager"){
        next()
    }else{
        res.redirect('/login')
    }
}