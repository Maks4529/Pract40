const mongoose = require('mongoose');

const revieSchema = new mongoose.Schema(
    {
        productId: {
            type: mongoose.Types.ObjectId,
        },
        rating: {
            type: Number,
        }, 
        comment: {
            type: String,
        },
    }
);

const Review = mongoose.model('Review', revieSchema);

module.exports = Review;