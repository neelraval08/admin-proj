const express = require('express')
const app=express()
const PORT=8000

const cookieParser= require('cookie-parser')

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.set('view engine','ejs')
app.use(express.static('public'))



//db connected
require('./config/db').connectDB()


/// cookie set
app.use(cookieParser())


//routes import
const View=require('./routes/View.route')
const Category=require('./routes/Category.route')
const adminRoute=require('./routes/admin.route')
const productRoute=require('./routes/product.routes')


////public req,res
app.use((req,res,next)=>{
    res.locals.req=req;
    next()
})



//routing
app.use('/',View)
app.use('/api/Category',Category)
app.use('/api/admin',adminRoute)
app.use('/api/product',productRoute)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});