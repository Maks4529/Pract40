const mongoose = require('mongoose');
const _ = require('lodash');
const {Product, User, Review} = require('./../models');
const createHttpError = require('http-errors');

module.exports.createProduct = async (req, res, next) => {
    const {body} = req;

    try {
        const createdProduct = await Product.create(body);

        if (!createdProduct){
            return next(createHttpError(400, 'Bad request'));
        }

        res.status(201).send({data: createdProduct})
    } catch (err) {
       next(err); 
    }
};

module.exports.getProducts = async (req, res, next) => {
    try {
       const foundProducts = await Product.find()
       .sort({_id: 1})
       
       res.status(200).send(foundProducts);
    } catch (err) {
        next(err);
    }
};

module.exports.getProductById = async (req, res, next) => {
    const {productId} = req.params; 

    try {
        const foundProduct = await Product.findById(productId);

        if (!foundProduct){
            return next(createHttpError(404, 'Product not found'));
        }

        res.status(200).send({data: foundProduct});
    } catch (err) {
        next(err);
    }
};

module.exports.updateProductById = async (req, res, next) => {
    const {productId} = req.params; 
    const {body} = req;

    try {
        const updatedProduct = await Product.findByIdAndUpdate(productId, body, {new: true});

        if (!updatedProduct){
            return next(createHttpError(404, 'Product not found'));
        }

        res.status(200).send({data: updatedProduct});
    } catch (err) {
        next(err);
    }
};

module.exports.deleteProductById = async (req, res, next) => {
    const {productId} = req.params; 

    try {
        const foundProduct = await Product.findByIdAndDelete(productId);

        if (!foundProduct){
            return next(createHttpError(404, 'Product not found'));
        }

        res.status(200).end();
    } catch (err) {
        next(err);
    }
};

module.exports.createProductReview = async (req, res, next) => {
    const {body, params: {productId}} = req;

    try {
        const foundProduct = await Product.findById(productId);

        if (!foundProduct){
            return next(createHttpError(404, 'Product not found'));
        }

        const newReview = {...body, productId: new mongoose.Types.ObjectId(productId)};

        const createdReview = await Review.create(newReview);

        const preparedReview = _.omit(createdReview.toObject(), ['updatedAt']);

        res.status(200).send({data: preparedReview});
    } catch (err) {
        next(err);
    }
};

module.exports.getProductReviews = async (req, res, next) => {
    const {productId} = req.params;

    try {
        const foundReviews = await Product.aggregate()
        .match({_id: new mongoose.Types.ObjectId(productId)})
        .lookup({
            from: 'reviews',
            localField: '_id',
            foreignField: 'productId',
            as: 'productReviews',
        })
        .project({productReviews: 1, _id: 0});

        if (!foundReviews.length){
            return next(createHttpError(404, 'Product not found'));
        }

        res.status(200).send({data: foundReviews});
    } catch (err) {
        next(err);
    }
};