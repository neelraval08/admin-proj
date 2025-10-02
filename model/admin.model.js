const mongoose = require("mongoose"); // ✅ Import Mongoose correctly

const common = {
    type: String,
    required: true,
    unique: true
};

// ✅ Use mongoose.Schema (capital "S")
const adminSchema = new mongoose.Schema({
    username: common,
    email: common,
    password: {
        ...common,
        unique: false
    },
    role:{
        type:String,
        enum:["admin","manager","employee"],
        default:"employee"
    }
}, {
    timestamps: true
});

// ✅ Use mongoose.model (imported from mongoose)
const Admin = mongoose.model('Admin', adminSchema);

module.exports = Admin;
