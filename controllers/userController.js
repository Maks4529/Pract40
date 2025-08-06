const mongoose = require('mongoose');
const _ = require('lodash');
const {User, Product, Order} = require('./../models');
const createHttpError = require('http-errors');

module.exports.createUser = async (req, res, next) => {
    const {body} = req;

    try {
        const createdUser = await User.create(body);

        if (!createdUser){
            return next(createHttpError(400, 'Bad request'));
        }

        res.status(201).send({data: createdUser})
    } catch (err) {
       next(err); 
    }
};

module.exports.getUsers = async (req, res, next) => {
    try {
       const foundUsers = await User.find()
       .sort({_id: 1})
       
       res.status(200).send(foundUsers);
    } catch (err) {
        next(err);
    }
};

module.exports.getUserById = async (req, res, next) => {
    const {userId} = req.params; 

    try {
        const foundUser = await User.findById(userId);

        if (!foundUser){
            return next(createHttpError(404, 'User not found'));
        }

        res.status(200).send({data: foundUser});
    } catch (err) {
        next(err);
    }
};

module.exports.updateUserById = async (req, res, next) => {
    const {userId} = req.params; 
    const {body} = req;

    try {
        const updatedUser = await User.findByIdAndUpdate(userId, body, {new: true});

        if (!updatedUser){
            return next(createHttpError(404, 'User not found'));
        }

        res.status(200).send({data: updatedUser});
    } catch (err) {
        next(err);
    }
};

module.exports.deleteUserById = async (req, res, next) => {
    const {userId} = req.params; 

    try {
        const foundUser = await User.findByIdAndDelete(userId);

        if (!foundUser){
            return next(createHttpError(404, 'User not found'));
        }

        res.status(200).end();
    } catch (err) {
        next(err);
    }
};

module.exports.createUserOrder = async (req, res, next) => {
    const {userId} = req.params;
    const {products} = req.body;

    try {
        const foundUser = await User.findById(userId);

        if (!foundUser){
            return next(createHttpError(404, 'User not found'));
        }

        let total = 0;

        for (const item of products){
            const product = await Product.findById(item.productId);
            if (!product) {
                return next(createHttpError(404, `Product not found: ${item.productId}`));
            }

            total += (product.price - product.discount) * item.quantity;
        }

        const createdOrder = await Order.create({
            userId: new mongoose.Types.ObjectId(userId),
            products,
            total,
            status: 'new',
        });

        res.status(201).send({data: createdOrder});
    } catch (err) {
        next(err);
    }
};

module.exports.getUserOrders = async (req, res, next) => {
    const {userId} = req.params;

    try {
        const foundUser = await User.findById(userId);

        if (!foundUser){
            return next(createHttpError(404, 'User not found'));
        }

        const foundOrders = await Order.find({userId: userId}).sort({_id: -1});

        res.status(200).send({data: foundOrders});
    } catch (err) {
        next(err);
    }
};