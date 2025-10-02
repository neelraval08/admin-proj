const Category = require("../model/Category.model")


exports.Store = async (req, res) => {
    try {
        console.log(req.body)
        const { Cat_name } = req.body

        await Category.create({ Cat_name })
        res.redirect('/viewcategory')
    } catch (error) {
        console.log(error);
    }
}


exports.trash = async (req, res) => {
    try {
        const { id } = req.params;
        await Category.findByIdAndDelete(id);
        res.redirect('/viewcategory')
    } catch (error) {
        console.log(error)
    }
}


exports.update=async(req,res)=>{
    try{
        const{id}=req.params;
        const {Cat_name}=req.body;
        await Category.findByIdAndUpdate(
            {
                _id:id
            },
            {Cat_name}
        )
        res.redirect('/viewcategory')
    }catch(error){
        console.log(error)
    }
}