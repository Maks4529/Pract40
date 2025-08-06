const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Types.ObjectId,
        },
        products: [
            { 
                productId: mongoose.Types.ObjectId,
                quantity: Number,
            },
        ],
        total: Number,
        status: String,
    }
);

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;