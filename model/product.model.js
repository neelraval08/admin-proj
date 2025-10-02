const { Schema,model } = require('mongoose');

const productschema = new Schema({
    
    Category: { 
        type:Schema.Types.ObjectId, 
        ref: 'Category' 
    }, 
    p_name: {
        type: String,
        required: true
    }
}, {
    timestamps: true
}
)
const Product = model("Product", productschema);
module.exports = Product;