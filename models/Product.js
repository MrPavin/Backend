const { Schema: ProductSchema, model: ProductModel } = require("mongoose");


const productSchema = new ProductSchema({
name: String,
price: Number,
description: String
});


module.exports = ProductModel("Product", productSchema);