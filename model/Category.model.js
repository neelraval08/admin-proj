const { Schema, model } = require("mongoose");

const CatSchema = new Schema(
    {
        Cat_name: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Category = model("Category", CatSchema);

module.exports = Category;
