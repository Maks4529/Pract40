const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
        },
        description: {
            type: String,
        },
        category: {
            type: String,
        },
        price: {
            type: Number,
        },
        stock: {
            type: Number,
        },
        discount: {
            type: Number,
        },
    }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;